import { addUrlProtocolPrefix } from '@/background/utils/ipfs';

declare const describe: any;
declare const it: any;
declare const expect: any;

describe('addUrlProtocolPrefix', () => {
  it('prepends https:// when missing protocol', () => {
    expect(addUrlProtocolPrefix('ipfs.io')).toBe('https://ipfs.io');
  });

  it('does not prepend when protocol is present', () => {
    expect(addUrlProtocolPrefix('https://ipfs.io')).toBe('https://ipfs.io');
    expect(addUrlProtocolPrefix('http://ipfs.io')).toBe('http://ipfs.io');
  });

  it('treats protocol as case-insensitive', () => {
    expect(addUrlProtocolPrefix('HTTPS://ipfs.io')).toBe('HTTPS://ipfs.io');
  });
});
