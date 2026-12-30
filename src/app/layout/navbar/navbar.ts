import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NotificationService } from '../../services/notification';
import { WorkspacePreferencesService } from '../../services/workspace-preferences';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private readonly notificationService = inject(NotificationService);
  private readonly preferencesService = inject(WorkspacePreferencesService);
  readonly notifications = toSignal(this.notificationService.records$, { initialValue: [] });
  readonly preferences = this.preferencesService.preferences;
  readonly unreadCount = computed(() => this.preferences().notifications ? this.notifications().filter((notification) => !notification.isRead).length : 0);
}
