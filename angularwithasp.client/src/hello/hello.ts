import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-hello',
  templateUrl: './hello.html',
  styleUrl: './hello.css',
})
export class Hello {
  protected readonly name = signal('World');
  protected readonly greetCount = signal(0);

  protected onNameInput(event: Event): void {
    this.name.set((event.target as HTMLInputElement).value);
  }

  protected greet(): void {
    this.greetCount.update((count) => count + 1);
  }
}
