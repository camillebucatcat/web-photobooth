const FILTER_NONE = 'none'

export function applyPhotoFilter(context, width, height, filter) {
  if (filter === FILTER_NONE || !['black-and-white', 'sepia'].includes(filter)) {
    return
  }

  const imageData = context.getImageData(0, 0, width, height)
  const pixels = imageData.data

  for (let index = 0; index < pixels.length; index += 4) {
    const red = pixels[index]
    const green = pixels[index + 1]
    const blue = pixels[index + 2]

    if (filter === 'black-and-white') {
      const luminance = Math.round(
        red * 0.2126 + green * 0.7152 + blue * 0.0722,
      )
      pixels[index] = luminance
      pixels[index + 1] = luminance
      pixels[index + 2] = luminance
      continue
    }

    pixels[index] = Math.min(255, Math.round(
      red * 0.393 + green * 0.769 + blue * 0.189,
    ))
    pixels[index + 1] = Math.min(255, Math.round(
      red * 0.349 + green * 0.686 + blue * 0.168,
    ))
    pixels[index + 2] = Math.min(255, Math.round(
      red * 0.272 + green * 0.534 + blue * 0.131,
    ))
  }

  context.putImageData(imageData, 0, 0)
}
