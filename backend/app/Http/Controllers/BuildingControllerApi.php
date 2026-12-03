<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Building;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Gate;

class BuildingControllerApi extends Controller
{
    
    public function index(Request $request)
    {
        $page = max(0, (int) $request->query('page', 0));
        $perpage = max(1, (int) $request->query('perpage', 5));
        $buildings = Building::orderBy('id')->limit($perpage)->offset($page * $perpage)->get();

        foreach ($buildings as $building) {
            $building->picture_link = $building->picture_url
                ? Storage::disk('s3')->temporaryUrl(
                    $building->picture_url,
                    now()->addMinutes(30)
                )
                : null;
        }

        return response($buildings);
    }


    public function total()
    {
        return response(Building::count());
    }

    public function show(string $id)
    {
        return response(Building::find($id));
    }
    
    public function store(Request $request)
    {

        if (!Gate::allows('create-building')) {
            return response()->json([
                'code' => 1,
                'message' => 'У вас нет прав на добавление корпуса',
            ]);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'picture' => 'required|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        try {
            $path = $request->file('picture')->store('buildings', 's3');

            if (!$path) {
                throw new \RuntimeException('Не удалось загрузить файл в S3');
            }

            $building = Building::create(['name' => $validated['name'], 'picture_url' => $path]);

            return response()->json($building, 201);
        } catch (\Throwable $error) {
            Log::error('Ошибка создания корпуса', ['message' => $error->getMessage()]);
            return response()->json(['message' => 'Не удалось создать корпус'], 500);
        }
    }



    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
