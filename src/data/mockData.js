export const contacts = [
  {
    id: 'sarah',
    name: 'Sarah Miller',
    initials: 'SM',
    lastMessage: 'The new design system looks great!',
    time: '10:25 AM',
    online: true,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop',
  },
  {
    id: 'erik',
    name: 'Erik Nielsen',
    initials: 'EN',
    lastMessage: 'Correction recommended for mobile...',
    time: '10:25 AM',
    online: true,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop',
  },
  {
    id: 'david',
    name: 'David Chen',
    initials: 'DC',
    lastMessage: 'Can we sync tomorrow?',
    time: 'Yesterday',
    online: false,
    avatar: null,
  },
  {
    id: 'alex',
    name: 'Alex Chen',
    initials: 'AC',
    lastMessage: 'Meeting at 3pm works for me.',
    time: 'Mon',
    online: false,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop',
  },
]

export const conversations = {
  sarah: {
    messages: [
      {
        id: 1,
        type: 'incoming',
        text: 'Hey! Did you get a chance to review the monochrome UI specs?',
        time: '10:20 AM',
      },
      {
        id: 2,
        type: 'outgoing',
        text: 'Yes, just finished. The brutalist shadow approach is really distinctive.',
        time: '10:22 AM',
      },
      {
        id: 3,
        type: 'incoming',
        text: 'Great! Here are the design tokens we agreed on:',
        time: '10:23 AM',
        code: `{
  "theme": "monochrome",
  "border_weight": "2px",
  "hex_range": ["#000000", "#FFFFFF", "#F2F2F2"]
}`,
      },
      {
        id: 4,
        type: 'incoming',
        text: 'The new design system looks great!',
        time: '10:25 AM',
      },
    ],
  },
  erik: {
    messages: [
      {
        id: 1,
        type: 'incoming',
        text: 'Hey! Did you get a chance to review the monochrome UI specs?',
        time: '10:20 AM',
      },
      {
        id: 2,
        type: 'outgoing',
        text: 'Yes, just finished. The brutalist shadow approach is really distinctive.',
        time: '10:22 AM',
      },
      {
        id: 3,
        type: 'incoming',
        text: 'Great! Here are the design tokens we agreed on:',
        time: '10:23 AM',
        code: `{
  "theme": "monochrome",
  "border_weight": "2px",
  "hex_range": ["#000000", "#FFFFFF", "#F2F2F2"]
}`,
        note: 'Note: 1px border fallback detected on mobile legacy views. Correction recommended.',
      },
      {
        id: 4,
        type: 'incoming',
        text: 'Correction recommended for mobile legacy views.',
        time: '10:25 AM',
      },
    ],
  },
  david: {
    messages: [
      {
        id: 1,
        type: 'incoming',
        text: 'Can we sync tomorrow?',
        time: 'Yesterday',
      },
      {
        id: 2,
        type: 'outgoing',
        text: 'Sure, 2pm works for me.',
        time: 'Yesterday',
      },
    ],
  },
  alex: {
    messages: [
      {
        id: 1,
        type: 'incoming',
        text: 'Meeting at 3pm works for me.',
        time: 'Mon',
      },
    ],
  },
}
