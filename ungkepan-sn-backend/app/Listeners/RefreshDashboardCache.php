<?php

namespace App\Listeners;

use App\Events\DashboardNeedsRefresh;
use Illuminate\Contracts\Queue\ShouldQueueAfterCommit;
use Illuminate\Queue\InteractsWithQueue;

class RefreshDashboardCache implements ShouldQueueAfterCommit
{
    public function handle(DashboardNeedsRefresh $event): void
    {
        \Illuminate\Support\Facades\Artisan::call('dashboard:refresh');
    }
}