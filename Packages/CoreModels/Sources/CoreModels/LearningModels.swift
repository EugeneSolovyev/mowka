import Foundation

public enum AlphabetLevel: String, Codable, Sendable {
    case none
    case recognizesSome
    case readsSlowly
}

public enum SpeakingComfort: String, Codable, Sendable {
    case listenFirst
    case repeatSupported
    case speakImmediately
}

public enum SkillTag: String, Codable, Hashable, Sendable {
    case graphemeRecognition
    case graphemeToPhoneme
    case wholeWordReading
    case listening
    case lexicalMeaning
    case phraseConstruction
    case supportedSpeaking
    case independentSpeaking
}

public struct LearnerProfile: Codable, Equatable, Sendable {
    public let alphabetLevel: AlphabetLevel
    public let speakingComfort: SpeakingComfort
    public let interfaceLocale: String
    public let targetLanguage: String

    public init(
        alphabetLevel: AlphabetLevel,
        speakingComfort: SpeakingComfort,
        interfaceLocale: String = "pl-PL",
        targetLanguage: String = "ru"
    ) {
        self.alphabetLevel = alphabetLevel
        self.speakingComfort = speakingComfort
        self.interfaceLocale = interfaceLocale
        self.targetLanguage = targetLanguage
    }
}

public struct LearningItem: Codable, Identifiable, Equatable, Sendable {
    public let id: String
    public let russian: String
    public let stressMarked: String?
    public let polishMeaning: String
    public let polishScaffold: String?
    public let audioAssetID: String?
    public let skillTags: Set<SkillTag>

    public init(
        id: String,
        russian: String,
        stressMarked: String? = nil,
        polishMeaning: String,
        polishScaffold: String? = nil,
        audioAssetID: String? = nil,
        skillTags: Set<SkillTag>
    ) {
        self.id = id
        self.russian = russian
        self.stressMarked = stressMarked
        self.polishMeaning = polishMeaning
        self.polishScaffold = polishScaffold
        self.audioAssetID = audioAssetID
        self.skillTags = skillTags
    }
}

public struct MasteryRecord: Codable, Equatable, Sendable {
    public let learningItemID: String
    public let skill: SkillTag
    public var mastery: Double
    public var confidence: Double
    public var nextReviewAt: Date?

    public init(
        learningItemID: String,
        skill: SkillTag,
        mastery: Double = 0,
        confidence: Double = 0,
        nextReviewAt: Date? = nil
    ) {
        self.learningItemID = learningItemID
        self.skill = skill
        self.mastery = mastery
        self.confidence = confidence
        self.nextReviewAt = nextReviewAt
    }
}

