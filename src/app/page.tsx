import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { ScrollProgressRibbon } from "@/components/ScrollProgressRibbon";
import { LoveParticleField } from "@/components/LoveParticleField";
import { LiquidRippleCursor } from "@/components/LiquidRippleCursor";
import { BirthdayLockScreen } from "@/components/BirthdayLockScreen";
import { BackgroundMusicPlayer } from "@/components/BackgroundMusicPlayer";
import { TactileTypingSound } from "@/components/TactileTypingSound";
import { OpeningCurtainSection } from "@/sections/opening-curtain/OpeningCurtainSection";
import { CrowningBubuSection } from "@/sections/crowning-bubu/CrowningBubuSection";
import { LettersDifferentVersionsSection } from "@/sections/letters-different-versions/LettersDifferentVersionsSection";
import { SevenLettersSection } from "@/sections/seven-letters-for-you/SevenLettersSection";
import { OurLittleUniverseSection } from "@/sections/our-little-universe/OurLittleUniverseSection";
import { MessageInABottleSection } from "@/sections/message-in-a-bottle/MessageInABottleSection";
import { NeverForgetSection } from "@/sections/never-forget/NeverForgetSection";
import { UnsentPagesSection } from "@/sections/unsent-pages/UnsentPagesSection";
import { SakuraWishTreeSection } from "@/sections/sakura-wish-tree/SakuraWishTreeSection";
import { SecretTreasureChestSection } from "@/sections/secret-treasure-chest/SecretTreasureChestSection";
import { PickYourFortuneSection } from "@/sections/pick-your-fortune/PickYourFortuneSection";
import { PrincessSurpriseWheelSection } from "@/sections/princess-surprise-wheel/PrincessSurpriseWheelSection";
import { FindHiddenPhotographSection } from "@/sections/find-hidden-photograph/FindHiddenPhotographSection";
import { OfficialPrincessCertificateSection } from "@/sections/official-princess-certificate/OfficialPrincessCertificateSection";
import { PrincessPrivilegeCardsSection } from "@/sections/princess-privilege-cards/PrincessPrivilegeCardsSection";
import { ComplimentRainSection } from "@/sections/compliment-rain/ComplimentRainSection";
import { TheVaishnaviTimesSection } from "@/sections/the-vaishnavi-times/TheVaishnaviTimesSection";
import { CandleWishSection } from "@/sections/candle-wish/CandleWishSection";
import { OurStoryFilmSection } from "@/sections/our-story-film/OurStoryFilmSection";
import { December29YearsSection } from "@/sections/december-29-years/December29YearsSection";
import { LetterFromFutureSection } from "@/sections/letter-from-future/LetterFromFutureSection";
import { MemoryMuseumSection } from "@/sections/memory-museum/MemoryMuseumSection";
import { LoveLetterPortraitSection } from "@/sections/love-letter-portrait/LoveLetterPortraitSection";
import { OpenWhenLettersSection } from "@/sections/open-when-letters/OpenWhenLettersSection";
import { OurLittleSoundtrackSection } from "@/sections/our-little-soundtrack/OurLittleSoundtrackSection";
import { DigitalHandwrittenNoteSection } from "@/sections/digital-handwritten-note/DigitalHandwrittenNoteSection";
import { FinalSakuraBloomSection } from "@/sections/final-sakura-bloom/FinalSakuraBloomSection";
import { SkyOf29StarsSection } from "@/sections/sky-of-29-stars/SkyOf29StarsSection";
import { BirthdayChoicesSection } from "@/sections/birthday-choices/BirthdayChoicesSection";
import { TheLastGiftSection } from "@/sections/the-last-gift/TheLastGiftSection";
import { HerLetterBackSection } from "@/sections/her-letter-back/HerLetterBackSection";

export default function BirthdayPage() {
  return (
    <SmoothScrollProvider>
      <BackgroundMusicPlayer />
      <TactileTypingSound />
      <LoveParticleField />
      <LiquidRippleCursor />
      <BirthdayLockScreen>
        <ScrollProgressRibbon />
        <main className="w-full flex flex-col">
          <OpeningCurtainSection />
          <CrowningBubuSection />
          <LettersDifferentVersionsSection />
          <SevenLettersSection />
          <OurLittleUniverseSection />
          <MessageInABottleSection />
          <NeverForgetSection />
          <UnsentPagesSection />
          <SakuraWishTreeSection />
          <SecretTreasureChestSection />
          <PickYourFortuneSection />
          <PrincessSurpriseWheelSection />
          <FindHiddenPhotographSection />
          <OfficialPrincessCertificateSection />
          <PrincessPrivilegeCardsSection />
          <ComplimentRainSection />
          <TheVaishnaviTimesSection />
          <CandleWishSection />
          <OurStoryFilmSection />
          <December29YearsSection />
          <LetterFromFutureSection />
          <MemoryMuseumSection />
          <LoveLetterPortraitSection />
          <OpenWhenLettersSection />
          <OurLittleSoundtrackSection />
          <DigitalHandwrittenNoteSection />
          <FinalSakuraBloomSection />
          <SkyOf29StarsSection />
          <BirthdayChoicesSection />
          <TheLastGiftSection />
          <HerLetterBackSection />
        </main>
      </BirthdayLockScreen>
    </SmoothScrollProvider>
  );
}
