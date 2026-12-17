import CoreModels
import Foundation

public struct MasteryEngine: Sendable {
    public init() {}

    public func applying(
        success: Bool,
        independence: Double,
        hintLevel: Int,
        to record: MasteryRecord,
        now: Date
    ) -> MasteryRecord {
        var result = record
        let safeIndependence = min(max(independence, 0), 1)
        let hintPenalty = min(Double(max(hintLevel, 0)) * 0.02, 0.08)
        let delta = success ? 0.12 * safeIndependence - hintPenalty : -0.04

        result.mastery = min(max(record.mastery + delta, 0), 1)
        result.confidence = min(max(record.confidence + (success ? 0.08 : 0.02), 0), 1)
        result.nextReviewAt = now.addingTimeInterval(reviewInterval(for: result.mastery))
        return result
    }

    private func reviewInterval(for mastery: Double) -> TimeInterval {
        switch mastery {
        case ..<0.2: return 10 * 60
        case ..<0.4: return 24 * 60 * 60
        case ..<0.6: return 3 * 24 * 60 * 60
        case ..<0.8: return 7 * 24 * 60 * 60
        default: return 14 * 24 * 60 * 60
        }
    }
}

