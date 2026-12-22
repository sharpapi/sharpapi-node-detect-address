const { SharpApiDetectAddressService } = require('../src');
const { version } = require('../package.json');

describe('SharpApiDetectAddressService', () => {
  test('posts the text to /content/detect_address and returns the status URL', async () => {
    const service = new SharpApiDetectAddressService('test-api-key');
    const response = { data: { status_url: 'https://sharpapi.com/api/v1/job/status/abc' } };
    const makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue(response);

    const statusUrl = await service.detectAddress('Our office is at 123 Main Street, New York, NY 10001');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/content/detect_address', { content: 'Our office is at 123 Main Street, New York, NY 10001' });
    expect(statusUrl).toBe(response.data.status_url);
  });

  test('sends the package version in the User-Agent', () => {
    const service = new SharpApiDetectAddressService('test-api-key');

    expect(service.userAgent).toBe(`@sharpapi/sharpapi-node-detect-address/${version}`);
  });
});
