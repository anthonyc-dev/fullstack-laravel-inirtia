<?php

namespace App\Http\Controllers\products;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardControllerV2 extends Controller
{
    public function index(): Response
    {
        return Inertia::render('DashboardV2');
    }
}
