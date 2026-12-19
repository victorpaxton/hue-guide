// On web there's no document directory. Keep the captured URI as-is.
export function savePassportPhoto(_stopId: string, capturedUri: string): string {
  return capturedUri;
}

export function passportPhotoUri(fileName: string | undefined): string | undefined {
  return fileName;
}

export function deleteAllPassportPhotos(): void {}