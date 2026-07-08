<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Tenant extends Model
{
    protected $fillable = ['nombre', 'direccion', 'telefono', 'fecha_finalizacion', 'estado'];
}
