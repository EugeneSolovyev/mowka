import CoreModels
import Foundation
import LearningEngine
import Testing

@Test func masteryAlwaysStaysWithinBounds() {
    let engine = MasteryEngine()
    let now = Date(timeIntervalSince1970: 0)
    let record = MasteryRecord(
        learningItemID: "fixture.word.mama",
        skill: .wholeWordReading,
        mastery: 0.99,
        confidence: 0.99
    )

    let updated = engine.applying(
        success: true,
        independence: 1,
        hintLevel: 0,
        to: record,
        now: now
    )

    #expect(updated.mastery == 1)
    #expect(updated.confidence == 1)
}

@Test func technicalUncertaintyDoesNotNeedToBeMappedToFailure() {
    let result = SpeechEvaluation(status: .technicalUncertainty)
    #expect(result.status == .technicalUncertainty)
}

