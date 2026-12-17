import CoreModels
import Foundation
import LearningEngine

public struct FixedClock: AppClock {
    public let now: Date

    public init(now: Date) {
        self.now = now
    }

    public func sleep(for duration: Duration) async throws {}
}

public final class SeededRandomSource: RandomSource, @unchecked Sendable {
    private var state: UInt64
    private let lock = NSLock()

    public init(seed: UInt64) {
        self.state = seed == 0 ? 0x9E3779B97F4A7C15 : seed
    }

    public func nextInt(in range: Range<Int>) -> Int {
        precondition(!range.isEmpty)
        lock.lock()
        defer { lock.unlock() }
        state ^= state << 13
        state ^= state >> 7
        state ^= state << 17
        return range.lowerBound + Int(state % UInt64(range.count))
    }
}

public struct ScriptedSpeechEvaluator: SpeechEvaluating {
    public let result: SpeechEvaluation

    public init(result: SpeechEvaluation) {
        self.result = result
    }

    public func evaluate(expectedTokenGroups: [String], audio: Data) async throws -> SpeechEvaluation {
        result
    }
}

public actor InMemoryProgressRepository: ProgressRepository {
    private var records: [String: MasteryRecord] = [:]
    private var appliedOperationIDs: Set<UUID> = []

    public init() {}

    public func masteryRecords() -> [MasteryRecord] {
        Array(records.values)
    }

    public func save(_ record: MasteryRecord, operationID: UUID) {
        guard appliedOperationIDs.insert(operationID).inserted else { return }
        records["\(record.learningItemID):\(record.skill.rawValue)"] = record
    }
}

