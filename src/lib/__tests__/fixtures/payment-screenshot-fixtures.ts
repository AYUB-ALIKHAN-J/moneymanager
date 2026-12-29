export const paymentScreenshotFixtures = [
  {
    name: 'GPay',
    text: `KL
To
Sri Sai 30
₹134
Paid to
Sri Sai 30
Message
Bike parking
UPI transaction ID
274901286426
Phone: 0431`,
    amount: 134,
    merchant: 'Sri Sai 30',
    reference: '274901286426',
    notes: 'Bike parking',
  },
  {
    name: 'PhonePe',
    text: `KL
KAVERI CINEMA KOVAI P LTD
Paid to
KAVERI CINEMA KOVAI P LTD
₹20
XX6310
UTR
622063793411
Message
Bike parking`,
    amount: 20,
    merchant: 'KAVERI CINEMA KOVAI P LTD',
    reference: '622063793411',
    notes: 'Bike parking',
  },
] as const;
