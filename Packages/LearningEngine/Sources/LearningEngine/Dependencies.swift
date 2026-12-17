import CoreModels
import Foundation

public protocol AppClock: Sendable {
    var now: Date { get }
    func sleep(for duration: Duration) async throws
}

public protocol RandomSource: Sendable {
    func nextInt(in range: Range<Int>) -> Int
}

public enum SpeechEvaluationStatus: String, Codable, Sendable {
    case understood
    case missingKeyFragment
    case technicalUncertainty
}

public struct SpeechEvaluation: Codable, Equatable, Sendable {
    public let status: SpeechEvaluationStatus
    public let matchedTokenGroups: [String]
    public let missingTokenGroups: [String]

    public init(
        status: SpeechEvaluationStatus,
        matchedTokenGroups: [String] = [],
        missingTokenGroups: [String] = []
    ) {
        self.status = status
        self.matchedTokenGroups = matchedTokenGroups
        self.missingTokenGroups = missingTokenGroups
    }
}

public protocol SpeechEvaluating: Sendable {
    func evaluate(expectedTokenGroups: [String], audio: Data) async throws -> SpeechEvaluation
}

public protocol AudioPlaying: Sendable {
    func play(assetID: String, rate: Double) async throws
}

public protocol ProgressRepository: Sendable {
    func masteryRecords() async throws -> [MasteryRecord]
    func save(_ record: MasteryRecord, operationID: UUID) async throws
}

