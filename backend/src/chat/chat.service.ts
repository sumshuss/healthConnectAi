import { Injectable } from '@nestjs/common';

@Injectable()
export class ChatService {
    getReply(message: string): string {
        const normalisedMessage = message.toLowerCase();

          if (normalisedMessage.includes('appointment')) {
      return 'Appointment booking is not available in this prototype.';
    }

     return 'Thank you for your message. How can I help you with our services?';
    }
}
