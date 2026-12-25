
import { Component, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Message } from './models/message.model';
import { ChatService } from './services/chat.service';

@Component({
  selector: 'app-chat',
  imports: [FormsModule],
  templateUrl: './chat.html',
  styleUrl: './chat.scss',
})
export class Chat {

  private readonly chatService = inject(ChatService);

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

    // Create the user's message
    const userMessage: Message = {
      id: this.nextMessageId++,
      role: 'user',
      content: content
    };

    // Add the user's message to the conversation
    this.messages.update(currentMessages => [
      ...currentMessages,
      userMessage
    ]);

    // Clear the input field
    this.draft = '';

    // Request a reply from the service
    const reply = this.chatService.getReply(content);

    // Create the assistant's message
    const assistantMessage: Message = {
      id: this.nextMessageId++,
      role: 'assistant',
      content: reply
    };

    // Add the assistant's response
    this.messages.update(currentMessages => [
      ...currentMessages,
      assistantMessage
    ]);
  }
}
