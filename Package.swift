// swift-tools-version: 6.0
import PackageDescription

let package = Package(
    name: "MowkaPackages",
    platforms: [.iOS(.v17), .macOS(.v14)],
    products: [
        .library(name: "CoreModels", targets: ["CoreModels"]),
        .library(name: "LearningEngine", targets: ["LearningEngine"]),
        .library(name: "TestSupport", targets: ["TestSupport"])
    ],
    targets: [
        .target(name: "CoreModels", path: "Packages/CoreModels/Sources/CoreModels"),
        .target(
            name: "LearningEngine",
            dependencies: ["CoreModels"],
            path: "Packages/LearningEngine/Sources/LearningEngine"
        ),
        .target(
            name: "TestSupport",
            dependencies: ["CoreModels", "LearningEngine"],
            path: "Packages/TestSupport/Sources/TestSupport"
        ),
        .testTarget(
            name: "LearningEngineTests",
            dependencies: ["LearningEngine", "TestSupport"],
            path: "Tests/LearningEngineTests"
        )
    ]
)

