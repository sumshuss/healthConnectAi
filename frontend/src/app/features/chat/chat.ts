
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Message } from './models/message.model';

@Component({
  selector: 'app-chat',
  imports: [FormsModule],
  templateUrl: './chat.html',
  styleUrl: './chat.scss',
})
export class Chat {

  readonly messages = signal<Message[]>([
    {
      id: 1,
      role: 'assistant',
      content: 'Hello! Welcome to HealthConnect AI. How can I help you today?'
    }
  ]);

  draft = '';

  private nextMessageId = 2;

  sendMessage(): void {

    const content = this.draft.trim();

    if (!content) {
      return;
    }

    const newMessage: Message = {
      id: this.nextMessageId++,
      role: 'user',
      content: content
    };

    this.messages.update(currentMessages => [
      ...currentMessages,
      newMessage
    ]);

    this.draft = '';
  }
}
