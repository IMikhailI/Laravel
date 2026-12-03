<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Building extends Model
{
    protected $table = 'building';
    public $timestamps = false;

    protected $fillable = ['name', 'picture_url'];

    public function rooms(): HasMany
    {
        return $this->hasMany(Room::class, 'building_id');
    }
}
