<?php

namespace App\Http\Controllers;

use App\Models\Patient;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $totalPatients = Patient::count();

        return Inertia::render('Dashboard', [
            'totalPatients' => $totalPatients,
        ]);
    }
}