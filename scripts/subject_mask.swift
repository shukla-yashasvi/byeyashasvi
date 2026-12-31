// Cut the subject out of a photograph using the macOS Vision framework
// (macOS 14 or later). Writes a greyscale mask the size of the upright photo.
//
//     swift scripts/subject_mask.swift <photo> <mask.png>

import CoreImage
import Foundation
import Vision

let arguments = CommandLine.arguments
guard arguments.count == 3 else {
  fatalError("usage: subject_mask.swift <photo> <mask.png>")
}

let source = URL(fileURLWithPath: arguments[1])
guard let photo = CIImage(contentsOf: source, options: [.applyOrientationProperty: true]) else {
  fatalError("cannot read \(source.path)")
}

let request = VNGenerateForegroundInstanceMaskRequest()
let handler = VNImageRequestHandler(ciImage: photo)
try handler.perform([request])
guard let result = request.results?.first else { fatalError("no subject found") }

let buffer = try result.generateScaledMaskForImage(forInstances: result.allInstances, from: handler)
try CIContext().writePNGRepresentation(
  of: CIImage(cvPixelBuffer: buffer),
  to: URL(fileURLWithPath: arguments[2]),
  format: .L8,
  colorSpace: CGColorSpace(name: CGColorSpace.linearGray)!
)
print("\(result.allInstances.count) subject(s), wrote \(arguments[2])")
