
export interface WeddingWish {
  id: string;
  name: string;
  message: string;
  timestamp: number;
  avatarColor: string;
}

export interface TimelineEvent {
  time: string;
  title: string;
  description: string;
  icon: string;
}

// Added GuestRSVP interface to fix error in RSVPForm.tsx
export interface GuestRSVP {
  id: string;
  name: string;
  attending: boolean;
  guestsCount: number;
  message: string;
  timestamp: number;
}

// Added ChatMessage interface to fix error in WeddingAssistant.tsx
export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
