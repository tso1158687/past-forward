// Reads the text in every .jpg of a folder with the text recognition built into macOS (Vision),
// and prints one line per image: "<file name><TAB><text>". Used to read subtitles that are burnt
// into a reference video, after ffmpeg has cut the subtitle strip out of one frame every two
// seconds. See tools/research/README.md.
//
//   swiftc -O tools/research/ocr-frames.swift -o /tmp/ocr-frames
//   /tmp/ocr-frames <folder of jpg frames> [language, default zh-Hans] > raw.tsv

import Foundation
import Vision
import AppKit

let dir = CommandLine.arguments[1]
let language = CommandLine.arguments.count > 2 ? CommandLine.arguments[2] : "zh-Hans"
let files = try FileManager.default.contentsOfDirectory(atPath: dir).filter { $0.hasSuffix(".jpg") }.sorted()
for name in files {
    let url = URL(fileURLWithPath: dir).appendingPathComponent(name)
    guard let img = NSImage(contentsOf: url), let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) else { continue }
    let req = VNRecognizeTextRequest()
    req.recognitionLevel = .accurate
    req.recognitionLanguages = [language]
    req.usesLanguageCorrection = true
    let handler = VNImageRequestHandler(cgImage: cg, options: [:])
    try? handler.perform([req])
    let text = (req.results ?? []).compactMap { $0.topCandidates(1).first?.string }.joined(separator: " ")
    print("\(name)\t\(text)")
}
