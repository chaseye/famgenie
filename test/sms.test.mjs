import assert from 'node:assert/strict';
import {twilioSignature, smsMode, checkinAnswer} from '../lib/sms.js';

// Twilio's documented example (Security page)
const sig = await twilioSignature('12345', 'https://mycompany.com/myapp.php?foo=1&bar=2',
  {CallSid: 'CA1234567890ABCDE', Caller: '+12349013030', Digits: '1234', From: '+12349013030', To: '+18005551212'});
assert.equal(sig, '0/KCTR6DLpKmkAf8muzZqo1nDgQ='); // matches an independent HMAC-SHA1 check
assert.equal(smsMode({DEV_SMS_LOG: '1'}), 'dry-run');
assert.equal(smsMode({}), 'off');
assert.equal(smsMode({TWILIO_ACCOUNT_SID: 'a', TWILIO_AUTH_TOKEN: 'b', TWILIO_FROM: '+1'}), 'live');

// Check-in replies: the digits work exactly as before, and short words count too.
for (const b of ['1', ' 1 ', '1!', '#1', '1 :)']) assert.deepEqual(checkinAnswer(b), {ans: '1', said: ''}, b);
for (const b of ['2', '2!!', '2 ']) assert.deepEqual(checkinAnswer(b), {ans: '2', said: ''}, b);
for (const [b, said] of [['Yes', 'yes'], ['yes!', 'yes'], ['Yep', 'yep'], ['ok', 'ok'], ['OK.', 'ok'], ['K', 'k'], ['Here', 'here'],
  ['I’m here', 'im here'], ["i'm here!", 'im here'], ['Made it', 'made it'], ['made it!!', 'made it'], ['Yes, made it', 'yes made it'],
  ['👍', '👍'], ['👍🏽', '👍'], ['✅', '✅']]) assert.deepEqual(checkinAnswer(b), {ans: '1', said}, b);
for (const [b, said] of [['HELP', 'help'], ['help!', 'help'], ['Need a ride', 'need a ride'], ['I need a ride.', 'i need a ride'],
  ['can you pick me up?', 'can you pick me up'], ['come get me', 'come get me']]) assert.deepEqual(checkinAnswer(b), {ans: '2', said}, b);
// Anything else still goes to the inbox: a longer message, a "no", a mix, or numbers that aren't an answer.
for (const b of ['', 'no', 'not yet', 'yes but I forgot my cleats', 'ok wait', '12', '10 min', 'PAY 40 Priya tutoring', 'Yes 👍 '.repeat(8), '1 and 2'])
  assert.equal(checkinAnswer(b), null, JSON.stringify(b));
console.log('sms: all tests passed');
