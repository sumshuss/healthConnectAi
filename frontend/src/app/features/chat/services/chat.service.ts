import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ChatService {

  getReply(message: string): string {
    return `Thank you for your message: "${message}". I'm currently a prototype of the HealthConnect assistant.`;
  }

}