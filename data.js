// ============================================================
// data.js -- Publication config + all issue content
// Fillip Newsletter — Static version
// ============================================================

const PUBLICATION_CONFIG = {
  publicationName:  'Fillip Newsletter',
  tagline:          'Weekly signals on capital, rights, fandom, IP, and monetization.',
  editionLabel:     'Sports · Entertainment · IP · Capital',
  coverageNote:     'Intelligence across sports, entertainment, media, IP, and live experiences — built for investors, operators, executives, founders, and anyone tracking where capital and culture are moving.',
  websiteUrl:          'https://www.fillip.com/',
  logoUrl:             'https://static.wixstatic.com/media/31a0b1_2a7321c29f1e49afa3c2cff18e741d5b~mv2.png/v1/fill/w_132,h_81,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Logotipo%2B9.png',
  beehiivSubscribeUrl: 'https://pablos-newsletter-a7789f.beehiiv.com/subscribe',
  linkedinUrl:         'https://www.linkedin.com/company/fillipgrp/posts/?feedView=all'
};

const MONTHLY_GROUPS = [

  // DECEMBER 2026
  {
    slug: 'december-2026',
    isCurrent: true,
    monthLabel: 'December 2026',
    editionTag: 'Sports · Entertainment · IP · Capital',
    publishedDate: '2026-12-06',
    dateRange: 'November 30 – December 6, 2026',
    introLine: 'Week one of December: MLB locked out its players over a salary cap, Dallas backed a $3.2 billion downtown Mavericks district as Pittsburgh unveiled a $455 million Steelers renovation and lease plan, Otro Capital bought about 20% of the Miami Grand Prix as Larry Berg began selling his LAFC stake and TGL teams reached $100 million valuations, and the U.S. became the second-largest soccer media rights market, while YouTube took the Oscars global in a $415 million deal, Bad Bunny topped Spotify Wrapped for a record fifth time, Penguin Random House launched PRH Media Group, Advance bought Lindblad Expeditions, Hershey bought BUILT and Audioboom bought Sonoro, Prada renamed its group 1913 Group and Google filed a patent for an AI-made personal TV channel.',
    issues: [

      // WEEK 1
      {
        slug: 'week-1-december-2026',
        issueNumber: '1',
        weekLabel: 'Week 1',
        dateRange: 'November 30 – December 6, 2026',
        publishedDate: '2026-12-06',
        issueTitle: 'Week 1 — December 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Cities and investors paid to anchor the places where fans gather — a $3.2 billion Mavericks district, a $455 million Steelers renovation and a stake in the Miami Grand Prix — as MLB locked out its players, YouTube took the Oscars global for $415 million, and buyers from Advance to Hershey paid up for brands with loyal audiences.',
        shareText: 'MLB locks out its players, Dallas backs a $3.2B Mavericks district, Pittsburgh plans a $455M Steelers renovation, Otro buys into the Miami Grand Prix, the U.S. passes Germany in soccer rights, YouTube lands the Oscars for $415M, Bad Bunny tops Wrapped again, PRH launches a production arm, Advance, Hershey and Audioboom make deals, Prada becomes 1913 Group and Google patents an AI TV channel — Week 1 December · Fillip.',
        coreSignal: 'This week money went to whoever controls where the audience shows up next. Dallas and Pittsburgh committed billions to keep their teams in place, and Otro Capital bought into a race weekend rather than a team. The Oscars left ABC for YouTube, taking less money for a global reach. Penguin Random House and Audioboom moved to own adaptation and creator IP themselves, and Advance and Hershey bought brands with loyal customers. In baseball, owners locked players out over how much of the money they get to keep.',
        ecosystemNews: [],
        stories: [
          {
            order: 1,
            tag: 'Labor',
            section: 'sports',
            accentText: '10th stoppage',
            headline: 'MLB Locks Out Players After Deadlock Over Salary Cap',
            emailSummary: '<strong>MLB</strong> locked out its players when the collective bargaining agreement expired, the <strong>10th work stoppage</strong> in the game\'s history. The owners\' plan has no cap in 2027, then a <strong>salary cap</strong> from 2028 with a $258.2 million ceiling and a $180.2 million floor, plus maximum contract lengths. The <strong>MLBPA</strong> proposed a "competitive integrity tax" on teams that spend less than $150 million on payroll. MLB has about $2.25 billion set aside, the union $415 million in reserves, and spring training opens Feb. 9.',
            whyItMatters: 'It is the first time since the 1994 strike that MLB owners are pushing for a salary cap, and both sides have reserves to wait out the dispute.',
            signalText: 'MLB locked out its players after the collective bargaining agreement expired.',
            sourceName: 'ESPN',
            sourceUrl: 'https://www.espn.com/mlb/story/_/id/50657752/mlb-lock-players-reaching-impasse-salary-cap',
            publishedDate: '2026-12-01'
          },
          {
            order: 2,
            tag: 'Infrastructure',
            section: 'sports',
            accentText: '$3.2B',
            headline: 'Dallas Backs $3.2B Mavericks District, Pittsburgh Unveils $455M Steelers Plan',
            emailSummary: 'The <strong>Dallas City Council</strong> voted 15-0 to support a proposed <strong>$3.2 billion</strong> downtown arena and entertainment district for the <strong>Mavericks</strong>, with about $2.4 billion from team ownership and an $885 million city contribution. Ownership will cover any cost overruns, and the plan includes a deck over Interstate 30 and a DART rail stop. In Pittsburgh, the Sports and Exhibition Authority and Allegheny County presented a 20-year <strong>Steelers</strong> lease extension with <strong>$455 million</strong> in Acrisure Stadium renovations paid by the team and the state, plus a non-relocation agreement.',
            whyItMatters: 'Both deals keep teams in their current cities by tying public money to development districts and limits on taxpayer risk, rather than funding team operations.',
            signalText: 'Dallas City Council voted 15-0 to support a $3.2 billion downtown Mavericks arena district.',
            sources: [
              { sourceName: 'NBA.com', sourceUrl: 'https://www.nba.com/mavs/news/mavs-chart-transformational-future-in-the-heart-of-downtown-dallas' },
              { sourceName: 'Sports Business Journal', sourceUrl: 'https://www.sportsbusinessjournal.com/Articles/2026/12/03/pittsburgh-allegheny-county-unveil-plans-for-455m-acrisure-stadium-renovation-and-steelers-lease-extension/' }
            ],
            publishedDate: '2026-12-02'
          },
          {
            order: 3,
            tag: 'Ownership',
            section: 'sports',
            accentText: '20%',
            headline: 'Miami Grand Prix, LAFC And TGL Teams Draw Minority Investors',
            emailSummary: '<strong>Otro Capital</strong>, which owns 24% of Alpine, bought a minority stake of about <strong>20%</strong> in the <strong>Miami Grand Prix</strong>, the race\'s first outside investor; terms were not disclosed and the money will fund a larger Paddock Club in 2027. Incoming MLS commissioner <strong>Larry Berg</strong> agreed to sell about 1% of his <strong>LAFC</strong> equity at a <strong>$1.4 billion</strong> valuation to the founders of Marquez Brothers International, maker of El Mexicano. In golf, several <strong>TGL</strong> teams have sold minority stakes at around $100 million, as Motor City Golf Club becomes the league\'s first expansion team.',
            whyItMatters: 'Minority deals are setting reference prices for assets that rarely trade, from a single F1 race to a new golf league.',
            signalText: 'Otro Capital bought a minority stake of about 20% in the Miami Grand Prix.',
            sources: [
              { sourceName: 'F1 Chronicle', sourceUrl: 'https://finance.yahoo.com/media-advertising/articles/miami-grand-prix-sells-20-121437795.html' },
              { sourceName: 'Sportico', sourceUrl: 'https://www.sportico.com/business/team-sales/2026/larry-berg-lafc-stake-sale-valuation-1234959974/' },
              { sourceName: 'Front Office Sports', sourceUrl: 'https://sports.yahoo.com/golf/articles/tgl-eyes-further-expansion-teams-200932752.html' }
            ],
            publishedDate: '2026-12-03'
          },
          {
            order: 4,
            tag: 'Media Rights',
            section: 'sports',
            accentText: '$2.3B',
            headline: 'U.S. Passes Germany As Second-Largest Soccer Media Rights Market',
            emailSummary: 'U.S. spending on soccer media rights reached <strong>$2.3 billion</strong> in 2026, behind only the U.K. at $3.4 billion and ahead of Germany at $2.2 billion, according to <strong>Ampere Analysis</strong>. Fox and Telemundo spent nearly $900 million combined on U.S. rights to the 2026 <strong>World Cup</strong>. U.S. spending on major club competitions, including MLS, the NWSL, Europe\'s big five leagues and UEFA, rose more than 150% between 2018 and 2026, while European spending stayed largely flat.',
            whyItMatters: 'European leagues facing flat home markets now have a larger U.S. buyer base to sell their international rights to.',
            signalText: 'U.S. soccer media rights spending reached $2.3 billion in 2026, second only to the U.K.',
            sourceName: 'The Hollywood Reporter',
            sourceUrl: 'https://www.hollywoodreporter.com/business/business-news/us-beats-germany-second-soccer-media-rights-market-world-cup-1236764706/',
            publishedDate: '2026-11-30'
          },
          {
            order: 5,
            tag: 'Media Rights',
            section: 'entertainment',
            accentText: '$415M',
            headline: 'YouTube To Stream Oscars Globally From 2029 In $415M Deal',
            emailSummary: '<strong>Google</strong> will pay the <strong>Academy</strong> $83 million a year from 2029 to 2033, a total of <strong>$415 million</strong>, to stream the Oscars worldwide on <strong>YouTube</strong>, according to filings with the Municipal Securities Rulemaking Board. The deal ends <strong>ABC</strong>\'s run as the Oscars broadcaster, which dates to 1976; ABC pays $145 million in 2027 and $149.3 million in 2028 for U.S. rights alone. The show will be free on YouTube, Google sells the ads, and the Academy keeps sponsorships in non-competing categories, worth about $50 million over five years, per Variety.',
            whyItMatters: 'The Academy accepted less money per year than ABC pays for the U.S. alone in exchange for a free global audience on YouTube.',
            signalText: 'Google will pay the Academy $83 million a year to stream the Oscars from 2029.',
            sourceName: 'The Independent',
            sourceUrl: 'https://www.independent.co.uk/arts-entertainment/films/news/youtube-oscars-streaming-deal-2029-b3096682.html',
            publishedDate: '2026-12-04'
          },
          {
            order: 6,
            tag: 'Music',
            section: 'entertainment',
            accentText: '19.5B streams',
            headline: 'Bad Bunny Tops Spotify Wrapped For A Record Fifth Time',
            emailSummary: '<strong>Spotify</strong>\'s 2026 Wrapped named <strong>Bad Bunny</strong> its Global Top Artist for a record fifth time, with more than <strong>19.5 billion</strong> streams this year, and his album "DeBÍ TiRAR MáS FOToS" was the most-streamed globally with more than 5 billion. Nearly 40% of his streams came from countries where Spanish is not the main language. <strong>KATSEYE</strong> was named the first Global Breakthrough Artist, <strong>Max Martin</strong> topped the new songwriter and producer lists, and The Joe Rogan Experience was the top podcast for a seventh year. More than 788 million people listened on Spotify in 2026.',
            whyItMatters: 'A Spanish-language catalog is now Spotify\'s biggest global draw, with a growing share of its streams coming from outside Spanish-speaking markets.',
            signalText: 'Bad Bunny was Spotify\'s most-streamed artist globally for a fifth time, with 19.5 billion streams.',
            sourceName: 'Spotify Newsroom',
            sourceUrl: 'https://newsroom.spotify.com/2026-12-02/2026-wrapped-top-artists-songs-albums-podcasts-audiobooks/',
            publishedDate: '2026-12-02'
          },
          {
            order: 7,
            tag: 'IP',
            section: 'entertainment',
            headline: 'Penguin Random House Launches PRH Media Group For Screen Adaptations',
            emailSummary: '<strong>Penguin Random House</strong> launched <strong>PRH Media Group</strong>, an in-house production company that will adapt the publisher\'s books for film, television, digital media and theater. It is led by president <strong>Stephen Christy</strong>, who started BOOM! Studios\' film and TV business, with Mette Norkjaer as vice president of development, and is based in Los Angeles. PRH Media signed with <strong>Range Media Partners</strong> to package adaptations, with access to Range Studios, Range Select and Range Games.',
            whyItMatters: 'The world\'s largest trade publisher is taking adaptation in-house instead of only selling rights to studios, which lets it keep more of the value of its catalog.',
            signalText: 'Penguin Random House launched an in-house production company, PRH Media Group, based in Los Angeles.',
            sourceName: 'The Hollywood Reporter',
            sourceUrl: 'https://www.hollywoodreporter.com/business/business-news/penguin-random-house-launches-in-house-production-company-exclusive-1236768259/',
            publishedDate: '2026-12-03'
          },
          {
            order: 8,
            tag: 'M&A',
            section: 'entertainment',
            accentText: '$3.2B',
            headline: 'Advance Buys Lindblad, Hershey Buys BUILT, Audioboom Buys Sonoro',
            emailSummary: '<strong>Advance</strong>, the parent of Condé Nast, agreed to buy cruise operator <strong>Lindblad Expeditions</strong> for <strong>$3.2 billion</strong> in cash; Lindblad hosts about 60,000 guests a year across eight brands, including National Geographic-Lindblad, and the deal is expected to close in spring 2027. <strong>Hershey</strong> agreed to buy protein-bar maker <strong>BUILT Brands</strong> for $2.8 billion in cash plus up to $400 million in contingent payments; BUILT expects about $500 million in 2026 net sales. <strong>Audioboom</strong> acquired <strong>Sonoro</strong>, a Spanish-language podcast network with 65 million monthly downloads and a Mexico City production hub, for undisclosed terms.',
            whyItMatters: 'Each buyer paid for a brand with an established, loyal audience — travelers, snackers or podcast listeners — instead of building one itself.',
            signalText: 'Advance, Condé Nast\'s parent, agreed to buy Lindblad Expeditions for $3.2 billion in cash.',
            sources: [
              { sourceName: 'Blooloop', sourceUrl: 'https://blooloop.com/news/lindblad-conde-nast-advance-acquisition' },
              { sourceName: 'The Hershey Company', sourceUrl: 'https://www.thehersheycompany.com/en_us/home/newsroom/press-release/2026-12-03-The-Hershey-Company-Announces-Intent-to-Acquire-BUILT-Brands.html' },
              { sourceName: 'PR Newswire', sourceUrl: 'https://www.prnewswire.com/news-releases/audioboom-announces-acquisition-of-sonoro-global-media-corp-the-leading-spanish-language-podcast-network-302952960.html' }
            ],
            publishedDate: '2026-12-03'
          },
          {
            order: 9,
            tag: 'Brands',
            section: 'entertainment',
            accentText: '€8B target',
            headline: 'Prada Renames Its Group 1913 Group After Versace Acquisition',
            emailSummary: '<strong>Prada</strong> is renaming its holding company <strong>1913 Group</strong>, after the year Fratelli Prada was founded in Milan, to reflect a wider portfolio following its acquisition of <strong>Versace</strong>, completed in December 2025. The group also owns Miu Miu, Church\'s, Car Shoe, Marchesi 1824 and Luna Rossa, and the Prada brand name is not changing. Versace contributed €441 million of €4.541 billion in group net revenue in the first nine months of 2026, and management targets <strong>€8 billion</strong> in revenue over the medium term.',
            whyItMatters: 'Separating the group name from its main brand presents the company as a multi-brand house, as Versace adds a second large label to the portfolio.',
            signalText: 'Prada is renaming its holding company 1913 Group; the Prada brand name stays.',
            sourceName: 'CNBC',
            sourceUrl: 'https://www.cnbc.com/2026/12/01/prada-1913-group-name-change.html',
            publishedDate: '2026-12-01'
          },
          {
            order: 10,
            tag: 'AI',
            section: 'entertainment',
            headline: 'Google Patent Filing Describes AI-Generated TV Channel Built Around You',
            emailSummary: '<strong>Google</strong> filed a patent application, "Creating a Channel of Video Experiences Tailored to a User," for a <strong>My Channel</strong> feature that would use a large language model to generate new videos for each viewer. Prompts would be built from viewing preferences, device context such as IP address, language and GPS, and demographic data, and the system could cast the viewer through an avatar and voice built from their photos. An ad stitcher could insert ads into each video. The examiner has issued a final rejection, which Google can amend or appeal, and no product is named.',
            whyItMatters: 'The filing describes a TV app that generates a new video for each viewer rather than recommending existing titles, with ads inserted directly into those videos.',
            signalText: 'Google filed a patent application for an AI-generated, personalized TV channel.',
            sourceName: 'Patentlyze',
            sourceUrl: 'https://patentlyze.com/patent/google-ai-made-tv-channel-built-around-you/',
            publishedDate: '2026-12-01'
          }
        ]
      }
    ]
  },

  // NOVEMBER 2026
  {
    slug: 'november-2026',
    isCurrent: false,
    monthLabel: 'November 2026',
    editionTag: 'Sports · Entertainment · IP · Capital',
    publishedDate: '2026-11-29',
    dateRange: 'November 2 – 29, 2026',
    introLine: 'Week one of November: Mark Walter shopped his Cadillac F1 team for about $3 billion as Fenway Sports Group circled, a Bezos-backed group gained a path to full control of Liverpool and the Dumonts took 69% of the Mavericks, while Team USA sought outside investors for its commercial arm, Gotham FC raised $100 million at a record $350 million valuation, the NFL and TMRW Sports unveiled Premier Flag, LIV Golf began winding down, The CW targeted TNT Sports rights, MLB raised its salary cap offer, American Express took its NBA and WNBA deal global, WNBA Finals Game 7 set a playoff viewership record, Sportfive bought 4sports Hockey, Eternal Fan pitched stadium memorials as a sponsorship category and Cristiano Ronaldo retired from Portugal duty, while Fox closed its $22 billion Roku deal, touring lifted third-quarter results at Live Nation, Hybe and MSG Entertainment, Disney planned several thousand layoffs and expanded its WWE partnership, and Justin Timberlake set a docuseries at Apple TV. Week two brought a 24-team College Football Playoff backed by a reported $1.7 billion ESPN deal, MotoGP\'s move to ESPN, Disney and Skydance weighing Ligue 1 bids and the WTA taking its media rights in-house, PGA Tour sponsorships above $1 billion as LIV Golf filed to liquidate, a 23% jump in NHL team values, RedBird\'s Milan Sports & Entertainment under Brett Yormark alongside Antoine Arnault at Paris FC and Josh Hart at Napoli Basket, CF Montréal and Otro\'s Alpine stake up for sale as Tom Brady left Birmingham City, Polymarket\'s $1.8 billion run rate and a $2 billion digital pack-rip market, flat MLS attendance and $19.2 million in Canadian sport-integrity funding, while Skydance set out its savings plan and an HBO Max-Paramount+ bundle, NFL teams bet on covered stadiums for year-round events, and Darth Vader\'s lightsaber sold for a record $4.875 million. Week three put the Sparks near a record $705 million sale as the Earthquakes changed hands at $625 million and Ares bought into KKR, Forbes valued F1 teams at an average $5.2 billion, Partners Group bought Rawlings, FIFA\'s $1.5 billion World Cup rights push lost NBCUniversal, NASCAR ratings hit a record low, MLB owners demanded a salary cap ahead of a lockout, the Pacers took game-worn memorabilia global and Nike laid out its Full Stride Ahead plan, while GTA VI posted $3.79 billion in day-one sales, Disney grew revenue 16% and confirmed more layoffs, Skydance merged its Warner Bros. and Paramount TV studios, Vivid Seats handed lenders 80% of its stock as StubHub tracked fandom-driven demand, Taco Bell launched its own golf event with Kevin Hart and Roku ordered a Harlem Globetrotters centennial special. Week four brought a J.P. Morgan report showing big four team values compounding at 12% a year, the NBA\'s push for at least €10 billion in European arenas, PIF\'s plan to sell up to 25% of Newcastle, a Chapter 7 threat from LIV Golf\'s creditors, MLB players backing full media revenue sharing, a 150% average fee uplift in UEFA\'s latest rights sales, a record 75 million viewers for the NBA\'s first month, a UAE SailGP team led by Hannah Mills, a 2031 Women\'s World Cup in the U.S., Mexico, Costa Rica and Jamaica streaming on Netflix and BC Partners Credit taking control of GSE Worldwide, while Netflix bought Radford Studio Center and Tidal moved to remove fully AI-generated music.',
    issues: [

      // WEEK 4
      {
        slug: 'week-4-november-2026',
        issueNumber: '4',
        weekLabel: 'Week 4',
        dateRange: 'November 23 – 29, 2026',
        publishedDate: '2026-11-29',
        issueTitle: 'Week 4 — November 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Private capital moved past teams and into what surrounds them — the NBA lined up at least €10 billion for European arenas, PIF opened Newcastle to outside equity and BC Partners took control of GSE Worldwide — as J.P. Morgan clocked 12% annual team-value growth, UEFA rights fees jumped about 150% in 10 markets, and Netflix bought a Los Angeles studio lot.',
        shareText: 'Team values outpace U.S. wealth, the NBA targets €10B for European arenas, PIF opens Newcastle to investors, LIV creditors threaten liquidation, MLB players back full media revenue sharing, UEFA fees jump 150%, the NBA draws 75M viewers, SailGP adds a UAE team, Netflix buys Radford Studio Center and Tidal bans fully AI-generated music — Week 4 November · Fillip.',
        coreSignal: 'Sports capital is moving from buying teams to funding what surrounds them. J.P. Morgan says team values have grown 12% a year since 2000, faster than the wealth of the people who buy them, so money now arrives through syndicates, funds and lenders. This week it went into arenas, with the NBA\'s €10 billion European plan, into stadiums, through new Newcastle equity, into agencies, with BC Partners at GSE, and into studio lots, with Netflix at Radford. Where an asset did not hold its value, as at LIV Golf, the fight turned to who gets paid first.',
        ecosystemNews: [],
        stories: [
          {
            order: 1,
            tag: 'Valuation',
            section: 'sports',
            accentText: '12% a year',
            headline: 'Big Four Team Values Outpace U.S. Wealth Growth, J.P. Morgan Says',
            emailSummary: 'A <strong>J.P. Morgan</strong> report finds NFL, NBA, MLB and NHL franchise values have compounded at about <strong>12% a year</strong> since 2000, against 6.8% for the S&P 500 and 7.3% for the top 0.1% of U.S. wealth. Only four teams were added across the leagues between 2000 and 2025, while U.S. billionaires per team rose from about 2 in 2002 to 7.3 in 2025. In 2022, the S&P 500 fell 19.4% while average team values rose 19.3%, and J.P. Morgan counts about 35 private-capital minority investments across the four leagues.',
            whyItMatters: 'Rising prices are shrinking the pool of buyers who can afford control alone, pushing deals toward syndicates of family offices, strategic partners and league-approved funds.',
            signalText: 'Big four franchise values have grown about 12% a year since 2000, J.P. Morgan reported.',
            sourceName: 'Front Office Sports',
            sourceUrl: 'https://frontofficesports.com/article/nfl-nba-mlb-nhl-valuations-outpace-surge-in-american-wealth/',
            publishedDate: '2026-11-23'
          },
          {
            order: 2,
            tag: 'Infrastructure',
            section: 'sports',
            accentText: '€10B',
            headline: 'NBA Targets At Least €10 Billion For European Arenas',
            emailSummary: 'The <strong>NBA</strong> announced an initiative targeting <strong>at least €10 billion</strong> to build and renovate arenas and surrounding entertainment districts across Europe, ahead of the league it plans to launch with <strong>FIBA</strong> in 2027. The investor group includes <strong>Apollo Sports Capital, Ares, Arctos, Blackstone, HPS, J.P. Morgan, Sixth Street and Stonepeak</strong>. The fund is separate from team purchase fees, and no amounts raised, projects or confirmed franchises have been disclosed. Deputy commissioner Mark Tatum said arenas host about 30 to 40 home basketball nights, leaving roughly 320 other days for concerts and events.',
            whyItMatters: 'The NBA is selling European arenas to private credit and infrastructure funds as year-round real estate, before any club has been confirmed.',
            signalText: 'The NBA is assembling investors for at least €10 billion in European arena development.',
            sourceName: 'Digg',
            sourceUrl: 'https://digg.com/sports/gw9xxrmh',
            publishedDate: '2026-11-25'
          },
          {
            order: 3,
            tag: 'Ownership',
            section: 'sports',
            accentText: '25%',
            headline: 'PIF Explores Selling Up To 25% Of Newcastle United',
            emailSummary: 'Saudi Arabia\'s <strong>Public Investment Fund</strong> has begun exploring the sale of up to <strong>25%</strong> of <strong>Newcastle United</strong> and has reportedly hired <strong>J.P. Morgan</strong> to find minority investors. The stake would come from a new share issue, so the money goes to the club rather than PIF, which owns about 84% and would keep control. Proceeds would fund a new or redeveloped St James\' Park and a proposed £190 million training ground at Woolsington Hall. PIF bought the club for £305 million in 2021.',
            whyItMatters: 'Newcastle is turning to outside equity to fund its stadium and training ground, as Premier League and UEFA spending rules limit what even a sovereign owner can put in.',
            signalText: 'Saudi Arabia\'s PIF is exploring a sale of up to 25% of Newcastle United.',
            sourceName: 'Yahoo Sports',
            sourceUrl: 'https://sports.yahoo.com/sports-business/articles/pif-sell-25-stake-newcastle-080039975.html',
            publishedDate: '2026-11-29'
          },
          {
            order: 4,
            tag: 'Restructuring',
            section: 'sports',
            accentText: '$2M',
            headline: 'LIV Golf Creditors Threaten Chapter 7 Over $2M Recovery Offer',
            emailSummary: 'The unsecured creditors\' committee in <strong>LIV Golf</strong>\'s Chapter 11 case opposes a wind-down plan that offers <strong>$2 million</strong> for general claims, a pool it says may exceed $1 billion, or less than one cent on the dollar. Creditors set a <strong>Dec. 4</strong> deadline to reach a deal before moving to convert the case to Chapter 7, where a court-appointed trustee would take over. Saudi Arabia\'s <strong>PIF</strong> is the largest creditor, with a nearly $500 million secured loan and $49.6 million in DIP financing. Creditors include Jon Rahm and Bryson DeChambeau.',
            whyItMatters: 'The fight decides how much of LIV\'s remaining value reaches players, vendors and contractors once PIF\'s secured claims are paid.',
            signalText: 'LIV Golf\'s unsecured creditors set a Dec. 4 deadline before seeking Chapter 7 liquidation.',
            sourceName: 'Front Office Sports',
            sourceUrl: 'https://frontofficesports.com/article/liv-golf-creditors-threaten-chapter-7-liquidation-over-2m-offer/',
            publishedDate: '2026-11-24'
          },
          {
            order: 5,
            tag: 'Labor',
            section: 'sports',
            accentText: '30 clubs',
            headline: 'MLB Players Agree To Share All Media Revenue Equally',
            emailSummary: 'The <strong>MLBPA</strong> said it agrees with the owners\' proposal to share <strong>all MLB media revenue</strong> equally across the 30 clubs, a step owners tied to a centralized local broadcast hub by 2028 and an end to blackouts. Clubs currently keep about half of their local media revenue. The union\'s statement did not mention the <strong>salary cap</strong> owners paired with the proposal, and said its own plans would add over $1 billion in aid to low-revenue clubs over the next CBA. Owners are expected to lock out players in just over a week.',
            whyItMatters: 'Players accepted the revenue-sharing half of the owners\' plan while rejecting the cap attached to it, splitting the two issues ahead of a lockout.',
            signalText: 'The MLBPA agreed to share all MLB media revenue equally across the 30 clubs.',
            sourceName: 'Yahoo Sports',
            sourceUrl: 'https://sports.yahoo.com/articles/mlbpa-commits-full-media-revenue-212008343.html',
            publishedDate: '2026-11-23'
          },
          {
            order: 6,
            tag: 'Media Rights',
            section: 'sports',
            accentText: '150%',
            headline: 'UEFA Awards Club Competition Rights In 10 Markets, Fees Up 150%',
            emailSummary: '<strong>UEFA</strong> awarded 2027–31 rights to the <strong>Champions League, Europa League and Conference League</strong> in 10 markets, with new partners in five. <strong>DAZN</strong> took all Champions League rights in Australia and all three competitions in Israel, Skai took Greece, Exxen took Türkiye from TRT, and Viaplay, CPSL, Cyta, Melita and PBS renewed. Sportcal understands the tender, run by UC3 and Relevent Football, produced an average uplift of about <strong>150%</strong> across the 10 markets.',
            whyItMatters: 'Smaller markets are paying sharply more for European club football as digital platforms like DAZN and Exxen bid against local broadcasters.',
            signalText: 'UEFA awarded 2027–31 club competition rights in 10 markets at about a 150% average uplift.',
            sourceName: 'Sportcal',
            sourceUrl: 'https://www.sportcal.com/media/uefa-awards-media-rights-to-club-competitions-in-10-markets/',
            publishedDate: '2026-11-23'
          },
          {
            order: 7,
            tag: 'Viewership',
            section: 'sports',
            accentText: '75M',
            headline: 'NBA\'s First Month Draws Record 75 Million Viewers, Up 20%',
            emailSummary: 'More than <strong>75 million</strong> people in the U.S. watched the <strong>NBA</strong> in the first month of the 2026–27 season across NBC/Peacock, Amazon Prime Video and ESPN, the league\'s best opening month, up 20% year over year. Games averaged <strong>2.62 million</strong> viewers, local viewership rose 24%, and viewers aged 18–34 were up 50%. Social video views reached a record 45 billion, and live streams on the NBA App and League Pass rose 50%.',
            whyItMatters: 'The NBA\'s new media partners are getting larger and younger audiences in the first season of their deals.',
            signalText: 'More than 75 million U.S. viewers watched the NBA\'s first month, up 20%.',
            sourceName: 'NBA.com',
            sourceUrl: 'https://www.nba.com/news/first-month-of-nba-season-reaches-more-than-75-million-viewers',
            publishedDate: '2026-11-23'
          },
          {
            order: 8,
            tag: 'League Expansion',
            section: 'sports',
            accentText: '14th team',
            headline: 'SailGP Adds UAE Team Led By Hannah Mills From 2027',
            emailSummary: '<strong>SailGP</strong> confirmed a <strong>UAE</strong> expansion team, its 14th nation and first from the Middle East, owned by <strong>Chris Bake</strong> alongside <strong>Mubadala Capital</strong>. Double Olympic champion <strong>Hannah Mills</strong> leaves Emirates GBR to become driver and SailGP\'s first female team principal, with Antonio Cozzolino as CEO. The team debuts in Hong Kong on Jan. 23–24, 2027. Bake also co-owns Emirates GBR, and Mubadala Capital bought the Brazilian team in 2024.',
            whyItMatters: 'Gulf capital is taking a larger share of SailGP\'s grid as the league pushes from 13 teams toward 20 by 2030.',
            signalText: 'SailGP confirmed a UAE team owned by Chris Bake and Mubadala Capital.',
            sourceName: 'SailGP',
            sourceUrl: 'https://sailgp.com/news/26/double-olympic-champion-hannah-mills-to-lead-new-aue-sailgp-team-from-2027/',
            publishedDate: '2026-11-24'
          },
          {
            order: 9,
            tag: 'Media Rights',
            section: 'sports',
            accentText: '48 teams',
            headline: 'U.S., Mexico, Costa Rica, Jamaica To Host 2031 Women\'s World Cup',
            emailSummary: '<strong>FIFA</strong> approved the joint bid from the U.S., <strong>Mexico, Costa Rica and Jamaica</strong> to host the 2031 Women\'s World Cup, which expands from 32 to <strong>48 teams</strong>. It is the third time for the U.S. and the first for the other three. <strong>Netflix</strong> holds exclusive rights in the U.S. and Canada for both the 2027 tournament in Brazil and 2031, and has the 2030 men\'s World Cup in Spain and Andorra.',
            whyItMatters: 'Netflix has secured two consecutive Women\'s World Cups in North America, the second a home tournament in U.S. time zones.',
            signalText: 'Netflix will exclusively stream the 2031 Women\'s World Cup in the U.S. and Canada.',
            sourceName: 'Netflix Tudum',
            sourceUrl: 'https://www.netflix.com/tudum/articles/fifa-womens-world-cup-2031-host-countries',
            publishedDate: '2026-11-23'
          },
          {
            order: 10,
            tag: 'Private Equity',
            section: 'sports',
            accentText: '275+ clients',
            headline: 'BC Partners Credit Takes Majority Of Sports Agency GSE Worldwide',
            emailSummary: '<strong>BC Partners Credit</strong>, the credit arm of $40 billion-plus manager BC Partners, is buying a majority of <strong>GSE Worldwide</strong> from <strong>Gatemore Capital Management</strong>, which first invested in 2018, and making a growth equity investment, on undisclosed terms. GSE represents more than 275 clients, led by golf and tennis talent, and runs events, hospitality and advisory businesses. BC Partners Credit has been GSE\'s senior lender and preferred equity investor since 2024 and also holds Riddell.',
            whyItMatters: 'A lender is converting its position into control of a sports agency, adding to a run of private-capital buys of talent businesses.',
            signalText: 'BC Partners Credit agreed to buy a majority interest in GSE Worldwide from Gatemore.',
            sourceName: 'Yahoo Finance',
            sourceUrl: 'https://finance.yahoo.com/media-advertising/articles/gse-worldwide-expands-strategic-partnership-150000754.html',
            publishedDate: '2026-11-25'
          },
          {
            order: 11,
            tag: 'Studios',
            section: 'entertainment',
            accentText: '45+ productions',
            headline: 'Netflix Buys Historic Radford Studio Center In Los Angeles',
            emailSummary: '<strong>Netflix</strong> is buying <strong>Radford Studio Center</strong>, the Los Angeles lot opened in 1928 where Gunsmoke, Seinfeld and That \'70s Show were made, on undisclosed terms. More than <strong>45</strong> Netflix shows and films are filming in Los Angeles this year. <strong>ZVantage</strong> will run the transition through its Backlot Studio Services platform, Cinelease will supply production equipment, and the existing studio team will be retained.',
            whyItMatters: 'Netflix is moving from renting production space in Los Angeles to owning it.',
            signalText: 'Netflix is buying Radford Studio Center in Los Angeles.',
            sourceName: 'Netflix',
            sourceUrl: 'https://about.netflix.com/en/news/netflix-purchases-radford-studio-center',
            publishedDate: '2026-11-24'
          },
          {
            order: 12,
            tag: 'Music IP',
            section: 'entertainment',
            accentText: '43%',
            headline: 'Tidal Will Remove And Reject Fully AI-Generated Tracks',
            emailSummary: 'Starting <strong>Dec. 9</strong>, <strong>Tidal</strong> will reject and remove any wholly AI-generated track and ban distributors from delivering them, while AI-assisted tracks remain allowed. Over the past 90 days, <strong>43%</strong> of tracks delivered to Tidal were detected as fully AI-generated, and about 27 million tracks, 6.3% of its catalog, carry the tag, with 96% receiving zero streams in three months. Tidal has taken down over 65,000 tracks for suspected artist impersonation, using detection from Ircam Amplify.',
            whyItMatters: 'A streaming service is cutting AI-generated volume out of its catalog and royalty pool entirely rather than just labeling it.',
            signalText: 'Tidal will remove all wholly AI-generated tracks from its platform starting Dec. 9.',
            sourceName: 'Tidal',
            sourceUrl: 'https://x.com/TIDAL/article/2125233598714487170',
            publishedDate: '2026-11-24'
          }
        ]
      },

      // WEEK 3
      {
        slug: 'week-3-november-2026',
        issueNumber: '3',
        weekLabel: 'Week 3',
        dateRange: 'November 16 – 22, 2026',
        publishedDate: '2026-11-22',
        issueTitle: 'Week 3 — November 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Buyers paid record multiples for scarce teams — the Sparks at about 23 times revenue, F1 teams at an average $5.2 billion, KKR at $1.78 billion — while businesses selling audiences and tickets felt the squeeze, from NASCAR\'s record-low ratings and FIFA\'s thinning bidder field to Vivid Seats handing lenders 80% of its stock, and Disney and Skydance cut costs and merged studios.',
        shareText: 'The Sparks near a record $705M sale, F1 team values jump 47%, Partners Group buys Rawlings, FIFA\'s $1.5B rights push thins out, NASCAR ratings hit a record low, MLB heads for a lockout, GTA VI posts $3.79B on day one, Disney confirms more layoffs and Skydance merges its TV studios — Week 3 November · Fillip.',
        coreSignal: 'Scarcity set the prices this week. The Sparks drew $705 million, about 23 times revenue, Forbes valued F1 teams at an average of 10.3 times revenue, and a KKR stake priced the franchise at $1.78 billion. Where buyers could get more of the same, money was harder to find: NBCUniversal left FIFA\'s 2030 rights race, NASCAR viewership hit a record low two years into a $7.7 billion deal, and Vivid Seats handed lenders 80% of its stock. Companies with plenty of content, Disney and Skydance among them, spent the week cutting costs and merging operations.',
        ecosystemNews: [],
        stories: [
          {
            order: 1,
            tag: 'Ownership',
            section: 'sports',
            accentText: '$705M',
            headline: 'Sparks Near Record $705M Sale Amid Earthquakes, KKR Deals',
            emailSummary: 'Private equity billionaire <strong>José E. Feliciano</strong> and his wife <strong>Kwanza Jones</strong>, who bought the Padres for $3.9 billion in August, are near a deal to buy the <strong>Los Angeles Sparks</strong> from Mark Walter for <strong>$705 million</strong>. That would more than double the WNBA record of $300 million paid for the Connecticut Sun earlier this year, at roughly 23 times revenue, above the Lakers\' 20x. Alden Global co-founder <strong>Heath Freeman</strong> is buying the <strong>San Jose Earthquakes</strong> and PayPal Park from John Fisher at a reported $625 million enterprise value, and <strong>Ares Management</strong> is buying 22.5% of IPL\'s <strong>Kolkata Knight Riders</strong> for about $400 million, valuing the team at $1.78 billion, pending BCCI approval.',
            whyItMatters: 'Team prices are being set at revenue multiples above the major men\'s leagues, as sellers under pressure, like Walter, and long-time owners, like Fisher, meet buyers with private capital.',
            signalText: 'José Feliciano and Kwanza Jones are near a $705 million deal for the Los Angeles Sparks.',
            sources: [
              { sourceName: 'Sportico', sourceUrl: 'https://www.sportico.com/business/team-sales/2026/wnba-los-angeles-sparks-sale-feliciano-jones-1234958926/' },
              { sourceName: 'Front Office Sports', sourceUrl: 'https://frontofficesports.com/article/as-owner-john-fisher-exits-mls-with-625m-earthquakes-deal/' },
              { sourceName: 'SportsAdda', sourceUrl: 'https://www.sportsadda.asia/cricket/news/ares-was-part-of-the-group-that-beat-kkrs-owners-to-trent-rockets-and-now-it-is-buying-22-5-of-kkr-for-400-million/' }
            ],
            publishedDate: '2026-11-19'
          },
          {
            order: 2,
            tag: 'Valuation',
            section: 'sports',
            accentText: '$9.5B',
            headline: 'Ferrari Leads F1 Team Values At $9.5B, Average Up 47%',
            emailSummary: 'Forbes values the 11 <strong>Formula 1</strong> teams at an average of <strong>$5.2 billion</strong>, up 47% from 2025, led by <strong>Ferrari</strong> at $9.5 billion and <strong>Mercedes</strong> at $9.2 billion, up 53% a year after Toto Wolff sold a minority stake at about $6 billion. <strong>Haas</strong> grew fastest, up 87% to $2.8 billion, and first-year entrant Cadillac is valued at $3 billion. Teams now trade at 10.3 times revenue on average, up from 2.3x seven years ago, and Mercedes and McLaren expect to pass $1 billion in revenue in 2026.',
            whyItMatters: 'The 2021 cost cap turned F1 teams into profit-making assets, and with the grid fixed at 11 teams, their revenue multiples are now closing in on the NFL and NBA.',
            signalText: 'Forbes valued Ferrari at $9.5 billion, the most valuable Formula 1 team.',
            sourceName: 'Forbes',
            sourceUrl: 'https://www.forbes.com/sites/brettknight/2026/11/20/most-valuable-formula-1-teams-2026-valuations-rev-up-in-new-era-of-profitability/',
            publishedDate: '2026-11-20'
          },
          {
            order: 3,
            tag: 'Private Equity',
            section: 'sports',
            accentText: '$186B AUM',
            headline: 'Partners Group Buys MLB\'s Official Baseball Supplier Rawlings',
            emailSummary: 'Swiss private-markets firm <strong>Partners Group</strong>, with $186 billion in assets under management, is buying <strong>Rawlings Sporting Goods</strong>, MLB\'s official baseball supplier, on undisclosed terms. <strong>MLB</strong> and existing shareholders will keep a meaningful stake. MLB and Seidler Equity Partners bought Rawlings from Newell Brands in 2018 for about $395 million, and summer reports said a sale could value it at up to $2 billion. Partners Group bought talent agency Sports Entertainment Group in September.',
            whyItMatters: 'Private equity is buying the suppliers and service businesses around leagues, not just teams, with the league itself staying invested.',
            signalText: 'Partners Group agreed to buy Rawlings, MLB\'s official baseball supplier.',
            sourceName: 'Front Office Sports',
            sourceUrl: 'https://frontofficesports.com/article/swiss-pe-firm-buys-mlbs-official-baseball-supplier-rawlings/',
            publishedDate: '2026-11-19'
          },
          {
            order: 4,
            tag: 'Media Rights',
            section: 'sports',
            accentText: '$1.5B',
            headline: 'FIFA Seeks $1.5B For U.S. World Cup Rights As Bidders Exit',
            emailSummary: '<strong>FIFA</strong> is seeking more than <strong>$1.5 billion</strong> for U.S. rights to the 2030 men\'s World Cup and a similar amount for 2034, but <strong>NBCUniversal</strong> is not bidding for NBC or Telemundo, following ESPN, CBS Sports, Skydance, Apple and YouTube out of the race. That leaves <strong>Fox</strong> and <strong>Netflix</strong> as the leading English-language candidates, with Univision likely key in Spanish and Amazon bidding separately. For comparison, Fox and Telemundo paid a combined $1.285 billion for 2026, a home tournament in U.S. time zones, while 2030 will be played mostly in Morocco, Portugal and Spain.',
            whyItMatters: 'FIFA is asking for more than it got for 2026 for a tournament played outside U.S. primetime, with fewer buyers competing for it.',
            signalText: 'NBCUniversal is not bidding for U.S. rights to the 2030 World Cup.',
            sourceName: 'Front Office Sports',
            sourceUrl: 'https://frontofficesports.com/article/fifas-1-5b-world-cup-rights-push-faces-shrinking-field/',
            publishedDate: '2026-11-20'
          },
          {
            order: 5,
            tag: 'Media Rights',
            section: 'sports',
            accentText: '2.42M viewers',
            headline: 'NASCAR Cup Viewership Hits Record Low Under $7.7B Rights Deals',
            emailSummary: '<strong>NASCAR Cup Series</strong> races averaged <strong>2.42 million</strong> viewers in 2026 across Fox, Amazon Prime Video, TNT Sports and NBC, down 2% from 2025 and 20% from four years earlier. The Nov. 8 finale at Homestead-Miami drew 2.47 million on NBC, the least-watched Cup finale on record. The sport is in the second year of seven-year rights deals worth <strong>$7.7 billion</strong>, and Amazon\'s races drew a median viewer age of 57.7, more than five years younger than its linear TV audience.',
            whyItMatters: 'NASCAR\'s media partners are paying more for a shrinking audience, putting pressure on the sport to show value through younger streaming viewers.',
            signalText: 'NASCAR Cup Series viewership averaged 2.42 million in 2026, down 2%.',
            sourceName: 'Front Office Sports',
            sourceUrl: 'https://frontofficesports.com/article/nascar-cup-series-ratings-hit-record-low-amid-new-media-deals/',
            publishedDate: '2026-11-17'
          },
          {
            order: 6,
            tag: 'Labor',
            section: 'sports',
            accentText: 'Salary cap',
            headline: 'MLB Owners Insist On Salary Cap As December Lockout Looms',
            emailSummary: '<strong>MLB</strong> owners met in New York ahead of the collective bargaining agreement\'s expiration in early December, with a lockout expected. Commissioner <strong>Rob Manfred</strong> said owners will not ratify a deal without a <strong>salary cap</strong>, which the players\' association is expected to reject. MLB has not lost games to a labor dispute since the 1994 strike.',
            whyItMatters: 'A salary cap would change how every MLB team budgets payroll, and a prolonged lockout puts the 2027 season\'s start and its revenue at risk.',
            signalText: 'Rob Manfred said MLB owners will not ratify a deal without a salary cap.',
            sourceName: 'Yahoo Sports',
            sourceUrl: 'https://sports.yahoo.com/articles/2026-owners-meetings-recap-120000136.html',
            publishedDate: '2026-11-20'
          },
          {
            order: 7,
            tag: 'Memorabilia',
            section: 'sports',
            accentText: '57 countries',
            headline: 'Pacers, Fever Launch Global Game-Worn Memorabilia Auctions With MatchWornShirt',
            emailSummary: '<strong>Pacers Sports & Entertainment</strong> signed a multi-year partnership with <strong>MatchWornShirt</strong> to auction game-worn items from the Pacers, the Indiana Fever and Gainbridge Fieldhouse to fans worldwide. Pacers auctions start this month, and Fever auctions launch in the 2027 WNBA season. PS&E also becomes a strategic advisor to MatchWornShirt, whose platform covers more than 450 teams. More than 75% of Fever fans live outside Indiana, according to the release.',
            whyItMatters: 'Teams are turning game-worn gear into a direct revenue stream sold to fans outside their home market.',
            signalText: 'Pacers Sports & Entertainment signed a multi-year memorabilia auction deal with MatchWornShirt.',
            sourceName: 'Indiana Pacers',
            sourceUrl: 'https://www.nba.com/pacers/news/pacers-sports-entertainment-and-matchwornshirt-announce-first-of-its-kindpartnership-to-offer-nba-and-wnba-game-worn-memorabilia-to-fans-worldwide',
            publishedDate: '2026-11-17'
          },
          {
            order: 8,
            tag: 'Sports Business',
            section: 'sports',
            accentText: '3 brands',
            headline: 'Nike Unveils "Full Stride Ahead" Strategy At 2026 Investor Day',
            emailSummary: '<strong>Nike</strong> held its 2026 Investor Day at its Beaverton, Oregon campus to present <strong>"Full Stride Ahead"</strong>, a strategy it says is designed to get closer to athletes and focus resources on its biggest long-term growth opportunities. The plan organizes Nike, Jordan and Converse into two categories, Performance Sports and Sportswear. Speakers included CEO <strong>Elliott Hill</strong>, CFO Dave Denton and Indiana Fever guard <strong>Caitlin Clark</strong>.',
            whyItMatters: 'Nike is reorganizing around sport categories and athletes as it works to restart growth across its three brands.',
            signalText: 'Nike presented its "Full Stride Ahead" strategy at its 2026 Investor Day.',
            sourceName: 'Complex via Yahoo Finance',
            sourceUrl: 'https://finance.yahoo.com/markets/stocks/articles/nike-investor-day-2026-everything-165011968.html',
            publishedDate: '2026-11-22'
          },
          {
            order: 9,
            tag: 'Gaming',
            section: 'entertainment',
            accentText: '$3.79B',
            headline: 'GTA VI Posts $3.79B In Day-One Sales, Take-Two Says',
            emailSummary: '<strong>Rockstar Games</strong> and parent <strong>Take-Two Interactive</strong> said <strong>Grand Theft Auto VI</strong> generated <strong>$3.79 billion</strong> in day-one retail sales, which the company calls the biggest entertainment launch in history across any medium. The game sold <strong>32.5 million</strong> units before release and holds a Metacritic score of 99. The sales figure is a company estimate through the end of Nov. 19.',
            whyItMatters: 'A single game outsold any film or album launch on day one, putting interactive IP at the top of entertainment\'s revenue charts.',
            signalText: 'Take-Two said GTA VI generated $3.79 billion in day-one retail sales.',
            sourceName: 'Take-Two Interactive',
            sourceUrl: 'https://www.take2games.com/ir/news/grand-theft-auto-vi-shatters-entertainment-box-office-records',
            publishedDate: '2026-11-20'
          },
          {
            order: 10,
            tag: 'Earnings',
            section: 'entertainment',
            accentText: '$25.95B',
            headline: 'Disney Revenue Rises 16% As It Confirms More Layoffs',
            emailSummary: '<strong>Disney</strong> reported fiscal fourth-quarter revenue up 16% to <strong>$25.95 billion</strong> and adjusted EPS of $1.77, with full-year revenue of $102.34 billion, and raised its dividend 33% to $2 a share. It is targeting about <strong>$3 billion</strong> in annual operating savings by fiscal 2029. Disney recorded <strong>$392 million</strong> in severance charges in fiscal 2026, including $212 million in the fourth quarter, and CFO <strong>Hugh Johnston</strong> said, "We do expect more layoffs." Disney+ and Hulu will merge into one app starting in December.',
            whyItMatters: 'Disney is cutting costs while profits grow, putting most of the savings into streaming, parks and cruises instead of easing them to protect margins.',
            signalText: 'Disney recorded $392 million in severance charges in fiscal 2026.',
            sources: [
              { sourceName: 'Zacks via Yahoo Finance', sourceUrl: 'https://finance.yahoo.com/markets/stocks/articles/disney-q4-earnings-beat-estimates-142800472.html' },
              { sourceName: 'TheStreet', sourceUrl: 'https://www.thestreet.com/employment/walt-disney-company-more-layoffs-392-million-dollars-severance-costs' }
            ],
            publishedDate: '2026-11-18'
          },
          {
            order: 11,
            tag: 'M&A',
            section: 'entertainment',
            accentText: 'Early 2027',
            headline: 'Skydance Merges Warner Bros. And Paramount TV Studios Into One',
            emailSummary: '<strong>Skydance</strong> will combine Warner Bros. Television Group and Paramount Television Studios into <strong>Warner Bros. Television Studios</strong>, launching in early 2027. <strong>Channing Dungey</strong> and <strong>Matt Thunell</strong> will serve as presidents, reporting to Skydance TV co-chair George Cheeks, and the new studio will sit alongside CBS Studios. The move comes nearly two months after the $110 billion acquisition of Warner Bros. Discovery closed.',
            whyItMatters: 'Merging the two studios cuts overlapping costs and gives Skydance one larger supplier for its own platforms and outside buyers.',
            signalText: 'Skydance will combine Warner Bros. and Paramount\'s TV studios in early 2027.',
            sourceName: 'KYMA',
            sourceUrl: 'https://kyma.com/play/entertainment/2026/11/20/skydance-to-combine-warner-bros-and-paramounts-tv-studios/',
            publishedDate: '2026-11-20'
          },
          {
            order: 12,
            tag: 'Live Events',
            section: 'entertainment',
            accentText: '80%',
            headline: 'Vivid Seats Hands Lenders 80% As StubHub Tracks Fandom Demand',
            emailSummary: '<strong>Vivid Seats</strong> agreed a recapitalization that cuts about <strong>$232 million</strong> of its $342 million net debt, adds $60 million in new financing and extends term loans to 2032, with lenders taking about <strong>80%</strong> of its common stock. The company\'s market cap is about $29 million, against nearly $2 billion at its 2021 IPO. Rival <strong>StubHub</strong>\'s year-end report found Latin music\'s share of U.S. concert demand rose more than 50% in the 30 days after Bad Bunny\'s Super Bowl show, and women\'s sports demand has grown nearly sixfold since 2019.',
            whyItMatters: 'Demand for live events is still growing, but the secondary ticketing market has room for fewer large players.',
            signalText: 'Vivid Seats lenders will take about 80% of its common stock.',
            sources: [
              { sourceName: 'Front Office Sports', sourceUrl: 'https://frontofficesports.com/article/vivid-seats-hands-lenders-80-percent-stock-232m-debt-deal/' },
              { sourceName: 'Kazi Magazine', sourceUrl: 'https://kazimagazine.com/news/stubhub-2026-trend-report' }
            ],
            publishedDate: '2026-11-19'
          },
          {
            order: 13,
            tag: 'Brand Content',
            section: 'entertainment',
            accentText: '9 holes',
            headline: 'Taco Bell Launches Its Own Golf Event Hosted By Kevin Hart',
            emailSummary: '<strong>Taco Bell</strong> created the <strong>Live Más Open</strong>, a nine-hole celebrity golf tournament hosted by <strong>Kevin Hart</strong> and played in Laguna Beach on Nov. 2, streaming on <strong>Peacock</strong> on Nov. 20 and airing on Golf Channel. The program carries no traditional advertising and features Taco Bell menu items made only for the event. Chief marketing officer <strong>Luis Restrepo</strong> said the company is already considering a second year.',
            whyItMatters: 'Advertisers are moving budget from buying ads in sports broadcasts to owning the event and the programming outright.',
            signalText: 'Taco Bell created and owns the Live Más Open golf tournament.',
            sourceName: 'IMDb',
            sourceUrl: 'https://www.imdb.com/fr/news/ni66115493/',
            publishedDate: '2026-11-17'
          },
          {
            order: 14,
            tag: 'Entertainment & IP',
            section: 'entertainment',
            accentText: '148M fans',
            headline: 'Roku Orders Harlem Globetrotters 100th Anniversary Special With UNINTERRUPTED',
            emailSummary: '<strong>Roku</strong> and the <strong>Harlem Globetrotters</strong> announced a one-hour documentary special marking the team\'s 100th anniversary, produced with <strong>UNINTERRUPTED</strong>, a label of Fulwell Entertainment, and executive produced by LeBron James and Maverick Carter. It premieres on Roku in early 2027. The Globetrotters have played for more than <strong>148 million</strong> fans across 123 countries and territories.',
            whyItMatters: 'Legacy sports brands are turning their history into original programming for streaming platforms.',
            signalText: 'Roku will premiere a Harlem Globetrotters 100th anniversary special in early 2027.',
            sourceName: 'Roku',
            sourceUrl: 'https://newsroom.roku.com/news/2026/11/roku-set-to-premiere-harlem-globetrotters-100th-anniversary-/no4wdhv7-1794855599',
            publishedDate: '2026-11-17'
          }
        ]
      },

      // WEEK 2
      {
        slug: 'week-2-november-2026',
        issueNumber: '2',
        weekLabel: 'Week 2',
        dateRange: 'November 9 – 15, 2026',
        publishedDate: '2026-11-15',
        issueTitle: 'Week 2 — November 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Rights holders made more to sell — the College Football Playoff doubled to 24 teams with ESPN, MotoGP, Ligue 1 and the WTA reworked their media rights, and RedBird turned AC Milan into a citywide platform — as early owners in CF Montréal, Alpine and Birmingham City headed for the exit, PGA Tour sponsorships passed $1 billion while LIV filed to liquidate, and Skydance set out billions in savings alongside an HBO Max-Paramount+ bundle.',
        shareText: 'The CFP goes to 24 teams, MotoGP picks ESPN, Ligue 1 draws Disney and Skydance, PGA Tour sponsorships top $1B as LIV liquidates, NHL values jump 23%, RedBird\'s Milan platform, CF Montréal and Alpine stakes for sale, Polymarket at $1.8B, Skydance\'s bundle and Vader\'s $4.875M lightsaber — Week 2 November · Fillip.',
        coreSignal: 'This week, value went to whoever could create more to sell. The College Football Playoff doubled its field and ESPN paid for the extra games. NFL owners are putting roofs on stadiums to host concerts and private events year-round. RedBird is building a holding company around AC Milan to add venues, an NBA Europe team and tennis, and Polymarket and digital pack rips are turning sports interest into transactions. Owners who could not grow what they sell sold out instead: the Saputos, Otro and Tom Brady all moved toward the exit.',
        ecosystemNews: [],
        stories: [
          {
            order: 1,
            tag: 'Media Rights',
            section: 'sports',
            accentText: '$1.7B',
            headline: 'College Football Playoff Expands To 24 Teams In ESPN Deal',
            emailSummary: 'The <strong>College Football Playoff</strong> will expand from 12 to <strong>24 teams</strong> starting with the 2027 season under an agreement with <strong>ESPN</strong>. ESPN reported a five-year deal worth nearly <strong>$1.7 billion</strong> for the expanded format, on top of the existing $7.8 billion package that runs through 2032. The field will have five automatic qualifiers and 19 at-large bids, and all four power conferences said this season\'s conference title games will be their last.',
            whyItMatters: 'Doubling the field creates new playoff inventory for ESPN to sell and replaces the conferences\' own championship games with CFP games.',
            signalText: 'The College Football Playoff will expand to 24 teams starting in 2027.',
            sourceName: 'Front Office Sports',
            sourceUrl: 'https://frontofficesports.com/article/college-football-playoff-to-expand-to-24-teams-beginning-in-2027-season/',
            publishedDate: '2026-11-09'
          },
          {
            order: 2,
            tag: 'Media Rights',
            section: 'sports',
            accentText: '18 countries',
            headline: 'MotoGP Picks ESPN, Ligue 1 Draws Bidders, WTA Takes Rights In-House',
            emailSummary: '<strong>MotoGP</strong> signed a two-year deal making <strong>ESPN</strong> its exclusive U.S. rights holder for 2027 and 2028, while ESPN networks and Disney+ keep coverage across Latin America, where the partnership dates to 2002 and spans 18 countries; select races in Argentina and Brazil can be sublicensed to free-to-air broadcasters. <strong>Disney</strong> and <strong>Skydance</strong> are considering bids for French <strong>Ligue 1</strong> domestic rights for 2027-2032, offered as full broadcast rights or exclusive streaming distribution. The <strong>WTA</strong> declined a merger with the ATP and is taking direct control of major events and broadcast deals, targeting about <strong>$400 million</strong> in tour revenue by 2029.',
            whyItMatters: 'Rights holders are choosing how their packages are cut and sold, from short terms to streaming-only tenders to in-house control, instead of handing one long bundle to a single partner.',
            signalText: 'MotoGP signed a two-year deal making ESPN its exclusive U.S. rights holder.',
            sources: [
              { sourceName: 'MotoGP', sourceUrl: 'https://www.motogp.com/en/news/2026/11/12/motogp-and-espn-announce-multi-year-broadcast-agreement-across-the-united-states-and-latin-america/1185285' },
              { sourceName: 'MarketScale', sourceUrl: 'https://www.marketscale.com/industries/business-services/the-early-scale-2026-11-14' },
              { sourceName: 'Sports Business Journal', sourceUrl: 'https://www.sportsbusinessjournal.com/Articles/2026/11/09/wta-finals-control-media-rights-fuel-wtas-growth-strategy/' }
            ],
            publishedDate: '2026-11-12'
          },
          {
            order: 3,
            tag: 'Sponsorship',
            section: 'sports',
            accentText: '$1B',
            headline: 'PGA Tour Sponsorships Top $1B As LIV Files Liquidation Plan',
            emailSummary: 'The <strong>PGA Tour</strong> said sponsorship revenue rose <strong>14%</strong> this year to more than <strong>$1 billion</strong>, led by a <strong>Rolex</strong> renewal, with Amazon Web Services, Raymond James and AbbVie among its sponsors. Sponsors are signed for almost every event of the Championship Series launching in 2028. <strong>LIV Golf</strong> filed a Chapter 11 plan to begin liquidation as early as January, under which more than $100 million in unsecured claims would share a <strong>$2 million</strong> pot funded by PIF, which has spent over $5 billion on LIV since 2022.',
            whyItMatters: 'Sponsor money is concentrating on the surviving tour while LIV\'s players, contractors and vendors stand to recover a small fraction of what they are owed.',
            signalText: 'PGA Tour sponsorship revenue rose 14% to more than $1 billion this year.',
            sources: [
              { sourceName: 'Bloomberg via Yahoo Finance', sourceUrl: 'https://finance.yahoo.com/media-advertising/articles/pga-tour-taps-rolex-amazon-150000026.html' },
              { sourceName: 'Front Office Sports', sourceUrl: 'https://frontofficesports.com/article/liv-golf-seeks-to-begin-liquidation-in-early-2027/' }
            ],
            publishedDate: '2026-11-11'
          },
          {
            order: 4,
            tag: 'Valuation',
            section: 'sports',
            accentText: '$2.71B',
            headline: 'NHL Team Values Rise 23% As Maple Leafs Top $5.4B',
            emailSummary: 'CNBC valued the average <strong>NHL</strong> team at <strong>$2.71 billion</strong>, up 23% in a year, with the <strong>Toronto Maple Leafs</strong> ($5.4 billion), New York Rangers ($4.7 billion) and Montreal Canadiens ($4.1 billion) the first hockey teams above $4 billion. Teams averaged $257 million in revenue, up 6%, but EBITDA fell 11% to $48 million on arena costs. Minority deals, including a 12.5% Hurricanes stake at a $2.66 billion valuation, are setting prices.',
            whyItMatters: 'Values are rising faster than profits, with minority stake sales rather than control deals setting the market price for NHL teams.',
            signalText: 'CNBC valued the average NHL team at $2.71 billion, up 23%.',
            sourceName: 'CNBC',
            sourceUrl: 'https://www.cnbc.com/2026/11/13/cnbcs-official-nhl-team-valuations-2026-how-the-32-clubs-stack-up.html',
            publishedDate: '2026-11-13'
          },
          {
            order: 5,
            tag: 'Ownership',
            section: 'sports',
            accentText: '71,500 seats',
            headline: 'RedBird Builds Milan Platform As Arnault, Hart Step Into European Clubs',
            emailSummary: '<strong>RedBird Capital</strong> launched <strong>Milan Sports & Entertainment</strong>, a holding company for its Milan assets anchored by AC Milan and the planned 71,500-seat Generali Stadium, with plans for a venue management business, a possible NBA Europe franchise and a San Donato entertainment site. Big 12 commissioner <strong>Brett Yormark</strong> becomes CEO, leaving the conference at the end of January 2027. In Paris, <strong>Antoine Arnault</strong> was elected Paris FC president, succeeding Pierre Ferracci, and Knicks star <strong>Josh Hart</strong> bought a minority stake in Napoli Basket.',
            whyItMatters: 'U.S.-style multi-asset ownership is reaching European clubs, with owners building venues, leagues and executive teams around a club rather than holding it alone.',
            signalText: 'RedBird launched Milan Sports & Entertainment and named Brett Yormark CEO.',
            sources: [
              { sourceName: 'Business Wire', sourceUrl: 'https://www.businesswire.com/news/home/20261113332795/en/RedBird-Capital-Partners-Launches-Milan-Sports-Entertainment-MSE-Appoints-Brett-Yormark-as-Chief-Executive-Officer' },
              { sourceName: 'Paris FC', sourceUrl: 'https://parisfc.fr/en/club-en/antoine-arnault-nomme-president-du-paris-fc/' },
              { sourceName: '2Playbook', sourceUrl: 'https://www.2playbook.com/clubes/estrella-knicks-josh-hart-invierte-en-americanizado-napoli-basket_24300_102.html' }
            ],
            publishedDate: '2026-11-13'
          },
          {
            order: 6,
            tag: 'Ownership',
            section: 'sports',
            accentText: '$750M',
            headline: 'CF Montréal, Alpine Stake For Sale As Brady Exits Birmingham',
            emailSummary: 'The <strong>Saputo family</strong> put MLS club <strong>CF Montréal</strong> up for sale after more than three decades, hiring BMO Capital Markets, and said it prefers a local buyer but may accept relocation. <strong>Otro Capital</strong> hired BDT & MSD Partners to sell its <strong>24%</strong> stake in Alpine\'s F1 team at a reported <strong>$750 million</strong> asking price, after buying in at a roughly $900 million team valuation in 2023. <strong>Tom Brady</strong> left Birmingham City, where he held 3.3% since 2023, with the club top of the Championship.',
            whyItMatters: 'Early investors are cashing out at higher prices, putting more minority stakes and a full MLS club on the market at once.',
            signalText: 'The Saputo family put MLS club CF Montréal up for sale.',
            sources: [
              { sourceName: 'ESPN', sourceUrl: 'https://www.espn.com/soccer/story/_/id/50436119/cf-montreal-owner-joey-saputo-announces-club-sale' },
              { sourceName: 'Grandprix.com', sourceUrl: 'https://www.grandprix.com/news/otro-hires-advisers-to-explore-sale-of-alpine-stake.html' },
              { sourceName: 'Sportsnet', sourceUrl: 'https://www.sportsnet.ca/soccer/article/tom-brady-exits-birmingham-city-stake-as-soccer-club-tops-english-second-tier/' }
            ],
            publishedDate: '2026-11-09'
          },
          {
            order: 7,
            tag: 'Betting',
            section: 'sports',
            accentText: '$1.8B',
            headline: 'Polymarket Hits $1.8B Run Rate As Digital Pack Rips Reach $2B',
            emailSummary: '<strong>Polymarket</strong> said annualized revenue topped <strong>$1.8 billion</strong>, up from $1 billion in June, as its U.S. exchange handled $14.5 billion in October volume; a new $1 billion round values it at <strong>$21 billion</strong> amid a CFTC investigation. Bank of America estimates <strong>digital pack rips</strong>, online openings of virtual sports card packs, at about <strong>$2 billion</strong> in annualized revenue, with weekly users up from about 50,000 to 1.7 million in a year. Fanatics, FanDuel, PrizePicks, Underdog and Crypto.com are in the space.',
            whyItMatters: 'Sports wagering is spreading through new products, event contracts and digital card packs, that draw large volumes while facing growing regulatory scrutiny.',
            signalText: 'Polymarket said its annualized revenue has topped $1.8 billion.',
            sources: [
              { sourceName: 'CNBC', sourceUrl: 'https://www.cnbc.com/2026/11/10/polymarket-annualized-revenue-us-growth.html' },
              { sourceName: 'Casino.org', sourceUrl: 'https://www.casino.org/news/digital-pack-rips-a-2b-industry-with-opportunity-for-sportsbooks/' }
            ],
            publishedDate: '2026-11-10'
          },
          {
            order: 8,
            tag: 'Attendance',
            section: 'sports',
            accentText: '0.3%',
            headline: 'MLS Attendance Grows Just 0.3% Despite World Cup Summer',
            emailSummary: '<strong>MLS</strong> average attendance rose 0.3% to <strong>22,063</strong> in 2026, with 11.25 million in total, its second-best season after 2024, per Sports Business Journal. Much of the gain came from <strong>Inter Miami</strong>, up 27.7% after opening Nu Stadium and featured in all five of the best-attended games. Inter Miami\'s revenue has grown from $56 million to about $200 million since <strong>Lionel Messi</strong> arrived in 2023, and he earns $28 million a year.',
            whyItMatters: 'A home World Cup did not lift league-wide attendance, and the growth that did come depended on one club and one player.',
            signalText: 'MLS average attendance rose 0.3% in 2026 to 22,063.',
            sourceName: 'Mundo Deportivo',
            sourceUrl: 'https://www.mundodeportivo.com/en/20261112/1004250300/mls-fails-to-capitalize-on-world-cup-buzz-as-attendance-grows-just-0-3-in-2026.html',
            publishedDate: '2026-11-12'
          },
          {
            order: 9,
            tag: 'Governance',
            section: 'sports',
            accentText: '$19.2M',
            headline: 'Canada Commits $19.2M To Safe Sport And Anti-Doping',
            emailSummary: 'Canada\'s federal government announced <strong>$19.2 million</strong> to restore trust in Canadian sport, through Secretary of State for Sport <strong>Adam van Koeverden</strong>. The funding includes <strong>$7.1 million</strong> for safe sport and an additional <strong>$11.75 million</strong> for anti-doping, with Sport Integrity Canada and the Sport Dispute Resolution Centre of Canada among recipients. Canada won 21 medals at Milano-Cortina 2026, its second-lowest total.',
            whyItMatters: 'Public money is going into the integrity systems that athletes and sponsors rely on, after years of underinvestment flagged by researchers.',
            signalText: 'Canada announced $19.2 million in federal funding for safe sport and anti-doping.',
            sourceName: 'The Link',
            sourceUrl: 'https://thelinknewspaper.ca/article/federal-government-launches-new-funding-for-safer-more-trusted-canadian-sports-system',
            publishedDate: '2026-11-10'
          },
          {
            order: 10,
            tag: 'Earnings',
            section: 'entertainment',
            accentText: '$7B',
            headline: 'Skydance Targets Billions In Savings, Plans HBO Max-Paramount+ Bundle',
            emailSummary: '<strong>Skydance</strong> reported third-quarter revenue of <strong>$7 billion</strong>, net earnings of $73 million and adjusted EBITDA of $1 billion, excluding Warner Bros. Discovery, whose deal closed after the quarter. It expects savings of at least $2.2 billion from overhead and real estate, $1 billion from marketing, $1.2 billion from technology and $1.4 billion from procurement, while still spending <strong>$30 billion</strong> a year on content. An <strong>HBO Max-Paramount+ bundle</strong> is due in early 2027.',
            whyItMatters: 'Bundling the two services ahead of a likely merger follows Disney\'s approach with Hulu and lets Skydance cut costs without shrinking its content budget.',
            signalText: 'Skydance plans an HBO Max and Paramount+ bundle for early 2027.',
            sourceName: 'The Hollywood Reporter',
            sourceUrl: 'https://www.hollywoodreporter.com/business/business-news/skydance-first-earnings-q3-post-wb-deal-1236751164/',
            publishedDate: '2026-11-09'
          },
          {
            order: 11,
            tag: 'Live Events',
            section: 'entertainment',
            accentText: '$269.3M',
            headline: 'NFL Teams Bet On Covered Stadiums For Year-Round Event Revenue',
            emailSummary: 'NFL teams are investing billions in covered stadiums to host concerts and private events, with Nashville\'s <strong>$2.1 billion</strong> Nissan Stadium opening in April 2027 and covered venues coming in Cleveland, Washington, Kansas City and Denver. Covered stadiums could outnumber open-air NFL venues 16-14 by 2031, per Sports Business Journal. The Raiders\' <strong>Allegiant Stadium</strong> earned <strong>$269.3 million</strong> from 13 concerts in 2025, and the Titans aim to host more than 300 private events a year.',
            whyItMatters: 'A roof turns a building used for about ten NFL games a year into a year-round venue that competes for tours and events.',
            signalText: 'Allegiant Stadium earned $269.3 million from 13 concerts in 2025.',
            sourceName: 'EssentiallySports',
            sourceUrl: 'https://www.newsbreak.com/essentially-sports-363861119/4997603712402-nfl-teams-bet-on-covered-stadiums-to-unlock-new-revenue-streams',
            publishedDate: '2026-11-10'
          },
          {
            order: 12,
            tag: 'Collectibles',
            section: 'entertainment',
            accentText: '$4.875M',
            headline: 'Darth Vader\'s Lightsaber Sells For $4.875M, A Star Wars Record',
            emailSummary: 'A screen-used <strong>Darth Vader</strong> lightsaber from "The Empire Strikes Back" and "Return of the Jedi" sold for <strong>$4.875 million</strong> at <strong>Heritage Auctions</strong>, the most ever paid for a Star Wars item. It beat Heritage\'s $3.875 million sale of Tom Jung\'s original poster painting and the $3.75 million paid for Luke Skywalker\'s lightsaber in July. Disney is marking the franchise\'s 50th anniversary with a theatrical re-release of the 1977 film on Feb. 19 and a Disney+ documentary on May 4.',
            whyItMatters: 'Prices for original-trilogy memorabilia keep climbing as Disney builds anniversary programming around the same IP.',
            signalText: 'Darth Vader\'s screen-used lightsaber sold for $4.875 million at Heritage Auctions.',
            sourceName: 'IGN',
            sourceUrl: 'https://me.ign.com/en/star-wars-episode-vi-return-of-the-jedi/249753/darth-vaders-actual-lightsaber-just-sold-for-4875-million-breaking-star-wars-auction-records',
            publishedDate: '2026-11-13'
          }
        ]
      },

      // WEEK 1
      {
        slug: 'week-1-november-2026',
        issueNumber: '1',
        weekLabel: 'Week 1',
        dateRange: 'November 2 – 8, 2026',
        publishedDate: '2026-11-08',
        issueTitle: 'Week 1 — November 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Owners moved capital between leagues — Mark Walter shopping a $3 billion F1 team, a Bezos-backed group eyeing all of Liverpool, the Dumonts taking 69% of the Mavericks — as Gotham FC set a women\'s soccer valuation record, Team USA opened its commercial arm to investors and LIV Golf ran out of rescuers, while Fox closed its $22 billion Roku deal and touring lifted Live Nation, Hybe and MSG.',
        shareText: 'Walter\'s $3B F1 sale, Liverpool\'s takeover path, the Dumonts take the Mavs, Gotham FC at $350M, Team USA seeks investors, the NFL\'s Premier Flag, LIV Golf winds down, The CW eyes TNT rights, MLB\'s cap offer, Fox closes Roku, Live Nation\'s $10.1B quarter, Disney layoffs and the Disney–WWE takeover — Week 1 November · Fillip.',
        coreSignal: 'This week, capital went to whoever controls the point of access. Fox paid $22 billion for the screen millions of homes use to reach every other streamer. Live Nation, Hybe and MSG grew on tickets, tours and residencies. Gotham FC\'s value jumped on a Queens stadium move rather than revenue, and Team USA put its commercial rights in front of outside money. Where no platform existed, the money left: LIV Golf burned through billions and folded once its backer stopped paying. Owning the access point, physical or digital, is what investors are paying for.',
        ecosystemNews: [],
        stories: [
          {
            order: 1,
            tag: 'Ownership',
            section: 'sports',
            accentText: '$3B',
            headline: 'Walter Shops $3B F1 Team As Liverpool, Mavericks Control Shifts',
            emailSummary: 'Dodgers chairman <strong>Mark Walter</strong> is reportedly seeking about <strong>$3 billion</strong> for his Cadillac Formula 1 team, with at least seven interested parties including <strong>Fenway Sports Group</strong>, owner of the Red Sox and Penguins. FSG has cash after selling 38% of Liverpool for just over $2.6 billion to <strong>1892 Holdings</strong>, a Jeff Bezos-backed group that, per The Athletic, could raise its stake to 69% or reach 100% within 12 months. In Dallas, <strong>Sivan and Patrick Dumont</strong> bought Miriam Adelson\'s shares to become controlling owners of the Mavericks with 69%, and can buy another 20% from Mark Cuban at the original $3.5 billion valuation.',
            whyItMatters: 'Owners are recycling capital across leagues, with proceeds from one sale funding the next bid, while staged deals let new buyers move from minority stakes to control without a fresh auction.',
            signalText: 'Mark Walter is seeking about $3 billion for his Cadillac Formula 1 team.',
            sources: [
              { sourceName: 'Yahoo Sports', sourceUrl: 'https://sports.yahoo.com/articles/dodgers-owner-mark-walter-potential-201546352.html' },
              { sourceName: 'Sports Illustrated', sourceUrl: 'https://www.si.com/soccer/jeff-bezos-surprise-route-full-liverpool-takeover' },
              { sourceName: 'ESPN', sourceUrl: 'https://www.espn.com/nba/story/_/id/50371176/dumonts-take-controlling-owners-mavericks' }
            ],
            publishedDate: '2026-11-04'
          },
          {
            order: 2,
            tag: 'Investment',
            section: 'sports',
            accentText: '$264M',
            headline: 'Team USA Seeks Outside Investors For New Commercial Rights Venture',
            emailSummary: 'The U.S. Olympic & Paralympic Committee is seeking outside financing for <strong>U.S. Olympic and Paralympic Ventures</strong>, a new entity covering sponsorship, licensing, content distribution and direct-to-consumer sales, CEO <strong>Sarah Hirshland</strong> told Sportico. Sky News reported the USOPC hired the <strong>Raine Group</strong> to explore a stake sale or debt raise. Team USA\'s revenue was <strong>$264 million</strong> in 2025, versus $496 million in the 2024 Paris year.',
            whyItMatters: 'Commercial-rights renewals for 2029 and beyond begin in January and the LA 2028 partnership dissolves after the Games, so outside investors could end up owning part of Team USA\'s commercial engine.',
            signalText: 'Team USA is seeking outside investment for a new commercial rights venture.',
            sourceName: 'Yahoo Sports',
            sourceUrl: 'https://sports.yahoo.com/articles/team-usa-seeks-private-investment-195448390.html',
            publishedDate: '2026-11-03'
          },
          {
            order: 3,
            tag: 'Valuation',
            section: 'sports',
            accentText: '$350M',
            headline: 'Gotham FC Raises $100M At Record $350M Women\'s Soccer Valuation',
            emailSummary: '<strong>Gotham FC</strong> announced a <strong>$100 million</strong> capital raise led by the <strong>Moelis family</strong>, adding seven new minority investors alongside the Tisch family and Next 3 Ventures. Yahoo Sports reported the deal values the two-time NWSL champion at <strong>$350 million</strong>, a record for a women\'s soccer team and an 84% premium over Forbes\' $190 million estimate in April. The club moves its matches to Etihad Park in Queens in 2028.',
            whyItMatters: 'Gotham\'s estimated 2025 revenue was $11 million, against $38 million at Angel City and the Kansas City Current, so investors are pricing the New York market and the stadium move rather than current earnings.',
            signalText: 'Gotham FC raised $100 million at a reported $350 million valuation.',
            sourceName: 'Hoodline',
            sourceUrl: 'https://hoodline.com/2026/11/gotham-fc-lands-100m-raise-valuation-reportedly-hits-record-350m/',
            publishedDate: '2026-11-06'
          },
          {
            order: 4,
            tag: 'Emerging Leagues',
            section: 'sports',
            accentText: '32 NFL owners',
            headline: 'NFL And TMRW Sports Unveil Premier Flag, Launching Summer 2027',
            emailSummary: 'The NFL and <strong>TMRW Sports</strong> unveiled <strong>Premier Flag</strong>, a professional flag football league for women and men launching in summer 2027 from a U.S. host city to be named in the coming weeks. Its investor group includes <strong>all 32 NFL club owners</strong>, institutional and strategic investors, current and former NFL players and women athletes. Populous is designing what the league calls the first purpose-built flag football stadium, and a Mexico City talent event is set for Nov. 22-23.',
            whyItMatters: 'NFL owners take an equity position in flag football\'s commercial rights ahead of the sport\'s Olympic debut at LA 2028, rather than leaving that ground to independent leagues.',
            signalText: 'All 32 NFL club owners invested in Premier Flag, a pro flag football league launching in 2027.',
            sourceName: 'NFL.com',
            sourceUrl: 'https://www.nfl.com/news/nfl-tmrw-sports-unveil-premier-flag-new-professional-flag-football-league-launching-summer-2027',
            publishedDate: '2026-11-02'
          },
          {
            order: 5,
            tag: 'Leagues',
            section: 'sports',
            accentText: '$300M',
            headline: 'LIV Golf Winds Down After Investors Pull Final $300M Rescue',
            emailSummary: '<strong>LIV Golf</strong> told a New Jersey bankruptcy court it will wind down after investors abandoned the "LIV 2.0" restructuring, which needed about <strong>$300 million</strong> from <strong>BC Partners Credit</strong>. A new Chapter 11 plan is to be filed, with a liquidation plan to follow, and there will be no LIV season in 2027. Saudi Arabia\'s PIF stopped funding in April after an estimated $5-6 billion.',
            whyItMatters: 'The collapse ends the most expensive attempt to build a rival men\'s golf tour and returns bargaining power over elite players to the PGA Tour and DP World Tour.',
            signalText: 'LIV Golf is winding down after investors pulled a $300 million rescue.',
            sourceName: 'Yahoo Sports',
            sourceUrl: 'https://sports.yahoo.com/articles/liv-golf-winds-down-investors-190217002.html',
            publishedDate: '2026-11-06'
          },
          {
            order: 6,
            tag: 'Media Rights',
            section: 'sports',
            accentText: '100M homes',
            headline: 'The CW Targets TNT Sports Rights And More CFP Games',
            emailSummary: 'Nexstar-owned <strong>The CW</strong> is pursuing live sports rights held by WBD\'s <strong>TNT Sports</strong>, as Skydance carries nearly $80 billion in debt and may shed some properties, SVP of sports <strong>Michael Perman</strong> confirmed. TNT\'s $1.575 billion NHL deal expires after 2027-28 and its $3.75 billion MLB deal after 2028. The CW, which reaches about 100 million U.S. homes, also wants more College Football Playoff games if the field expands to 24 teams.',
            whyItMatters: 'A broadcast network bidding for cable rights gives leagues another buyer if Skydance\'s debt load pushes TNT properties back onto the market.',
            signalText: 'The CW confirmed it is pursuing sports rights currently held by TNT Sports.',
            sourceName: 'Front Office Sports',
            sourceUrl: 'https://frontofficesports.com/article/the-cw-eyes-tnt-sports-rights-more-cfp-games/',
            publishedDate: '2026-11-03'
          },
          {
            order: 7,
            tag: 'League Economics',
            section: 'sports',
            accentText: '$258.2M',
            headline: 'MLB Raises Salary Cap Offer To $258.2M, Delays Start To 2028',
            emailSummary: 'MLB proposed delaying a hard salary cap and floor by one year to <strong>2028</strong>, raising the cap from $245.3 million to <strong>$258.2 million</strong> and the floor from $171.2 million to $180.2 million. On 2026 payrolls, 12 clubs would need to add a combined $636 million and eight would need to cut $528 million, led by the <strong>Dodgers</strong>\' $433 million payroll. A lockout is expected when the labor deal expires Dec. 1.',
            whyItMatters: 'A cap and floor would limit what the richest clubs can spend and force low-payroll teams to spend more, changing the economics of owning an MLB franchise.',
            signalText: 'MLB proposed a $258.2 million salary cap starting in 2028.',
            sourceName: 'Front Office Sports',
            sourceUrl: 'https://frontofficesports.com/article/mlb-raises-salary-cap-offer-pushes-start-back-to-2028/',
            publishedDate: '2026-11-03'
          },
          {
            order: 8,
            tag: 'Sponsorship',
            section: 'sports',
            headline: 'American Express Expands NBA And WNBA Deal Into Global Partnership',
            emailSummary: 'The NBA, WNBA and <strong>American Express</strong> expanded their partnership globally in a multiyear deal naming Amex <strong>Official Payments Partner</strong> of both leagues, also covering the NBA G League and NBA Take-Two Media. Amex is associate partner of the NBA Global Games in <strong>Mexico City</strong> (Nov. 7), Paris and Manchester, presenting partner of select NBA Houses and a new partner of USA Basketball\'s showcase and 3x3 national teams.',
            whyItMatters: 'The NBA is packaging its international games and USA Basketball into single sponsor deals, giving one brand reach across every market where the league plays.',
            signalText: 'American Express became Official Payments Partner of the NBA and WNBA worldwide.',
            sourceName: 'NBA',
            sourceUrl: 'https://pr.nba.com/american-express-nba-wnba-partnership/',
            publishedDate: '2026-11-02'
          },
          {
            order: 9,
            tag: 'Viewership',
            section: 'sports',
            accentText: '3.3M',
            headline: 'WNBA Finals Game 7 Draws 3.3M, A League Playoff Record',
            emailSummary: 'The <strong>Golden State Valkyries</strong> beat the Atlanta Dream 68-63 in the first Game 7 in WNBA Finals history, drawing <strong>3.3 million</strong> viewers across USA, CNBC and Peacock. It was the most-watched playoff game in league history, and the series averaged <strong>1.89 million</strong> viewers, a Finals record, above the 1.5 million average in 2024. The numbers came without Caitlin Clark or the Indiana Fever.',
            whyItMatters: 'Record audiences without Caitlin Clark show WNBA viewership no longer depends on one player, which supports pricing for sponsors and broadcasters.',
            signalText: 'WNBA Finals Game 7 drew 3.3 million viewers, a league playoff record.',
            sourceName: 'Yahoo Sports',
            sourceUrl: 'https://sports.yahoo.com/articles/wnba-finals-game-7-becomes-121000843.html',
            publishedDate: '2026-11-04'
          },
          {
            order: 10,
            tag: 'M&A',
            section: 'sports',
            accentText: '300 clients',
            headline: 'Sportfive Acquires 4sports Hockey, Adding About 300 Hockey Clients',
            emailSummary: '<strong>Sportfive</strong> agreed to acquire <strong>4sports Hockey</strong>, a Zug, Switzerland-based ice hockey agency with offices in Germany, Sweden, Finland and the U.S. and around 300 clients, including NHL players such as Rasmus Andersson of the Vegas Golden Knights. Founder <strong>Daniel Giger</strong> will keep leading the business alongside Peter Forsberg and others. Financial terms were not disclosed.',
            whyItMatters: 'The deal adds ice hockey to Sportfive\'s athlete management business in golf, soccer and tennis, as agencies grow by buying specialist firms with existing client lists.',
            signalText: 'Sportfive acquired ice hockey agency 4sports Hockey.',
            sourceName: 'Sportcal',
            sourceUrl: 'https://www.sportcal.com/news/sportfive-acquires-4sports-hockey-to-expand-athlete-management-business/',
            publishedDate: '2026-11-02'
          },
          {
            order: 11,
            tag: 'Sponsorship',
            section: 'sports',
            accentText: '$904–$5,904',
            headline: 'Eternal Fan Pitches Stadium Memorials As A New Sponsorship Category',
            emailSummary: '<strong>Eternal Fan</strong>, founded by Iowa funeral home owner <strong>Matt Linn</strong> and incorporated in 2013, places "fan memorials" at sports venues and sells storage spaces inside them for personal keepsakes. After a 2018 memorial at Richmond Raceway with spaces at $250 to $300, its <strong>Jacksonville Jaguars</strong> deal sells spaces from $904 to $5,904 at the renovated EverBank Stadium. Linn says a Power Four school is close to signing.',
            whyItMatters: 'Teams get a new licensing category with no build cost, and Linn is pitching colleges facing NIL costs on tying memorial spaces to donor giving.',
            signalText: 'Eternal Fan sells memorial spaces at the Jaguars\' stadium for $904 to $5,904.',
            sourceName: 'Sports Business Journal',
            sourceUrl: 'https://www.sportsbusinessjournal.com/Articles/2026/11/02/a-fan-forever-eternal-fan-sells-afterlife-experience-category/',
            publishedDate: '2026-11-02'
          },
          {
            order: 12,
            tag: 'Football',
            section: 'sports',
            accentText: '146 goals',
            headline: 'Cristiano Ronaldo Retires From Portugal After 23 Years, 146 Goals',
            emailSummary: '<strong>Cristiano Ronaldo</strong>, 41, retired from international football after 23 years with Portugal, following a fallout with coach <strong>Jorge Jesus</strong> and a 30-day federation suspension for walking out of the national team. He leaves with the men\'s international records of <strong>146 goals</strong> in <strong>234 games</strong>. He will keep playing for <strong>Al Nassr</strong>, sitting on 985 career goals as he chases 1,000.',
            whyItMatters: 'Coming less than a month after Lionel Messi\'s last game for Argentina, Ronaldo\'s exit removes the two biggest draws of the past two decades from international football.',
            signalText: 'Cristiano Ronaldo retired from international football with Portugal.',
            sourceName: 'ESPN',
            sourceUrl: 'https://www.espn.com/soccer/story/_/id/49266866/cristiano-ronaldo-portugal-jorge-jesus-retires-international',
            publishedDate: '2026-11-05'
          },
          {
            order: 13,
            tag: 'M&A',
            section: 'entertainment',
            accentText: '$22B',
            headline: 'Fox Closes $22B Roku Deal, Reaching Over 100M Households',
            emailSummary: '<strong>Fox Corp.</strong> completed its <strong>$22 billion</strong> acquisition of <strong>Roku</strong>, closing in less than five months after a Justice Department review. Roku founder <strong>Anthony Wood</strong> joins Fox\'s board and becomes co-chair of Fox Digital Platforms, which will house Roku, Tubi, Fox One and Red Seat Ventures. Roku brings an install base of more than 100 million households worldwide.',
            whyItMatters: 'Fox now owns the gateway many U.S. homes use to reach Netflix, YouTube and Disney+, and can sell its advertising across that platform alongside Tubi and the Roku Channel.',
            signalText: 'Fox completed its $22 billion acquisition of Roku.',
            sourceName: 'The Hollywood Reporter',
            sourceUrl: 'https://www.hollywoodreporter.com/business/digital/fox-closes-roku-deal-creating-new-streaming-power-player-1236749375/',
            publishedDate: '2026-11-06'
          },
          {
            order: 14,
            tag: 'Earnings',
            section: 'entertainment',
            accentText: '$10.1B',
            headline: 'Touring Lifts Q3 At Live Nation, Hybe And MSG Entertainment',
            emailSummary: '<strong>Live Nation</strong> posted record Q3 revenue of <strong>$10.1 billion</strong>, up 19%, as attendance grew 19% to 61 million and international fans drove 60% of the growth. <strong>Hybe</strong> more than doubled revenue to a record 1.53 trillion won as the BTS world tour generated 726.8 billion won in concert sales. <strong>MSG Entertainment</strong> grew revenue 37% to $217.1 million on residencies from Harry Styles, Bon Jovi and Phish, the most concerts ever held at Madison Square Garden in a quarter.',
            whyItMatters: 'All three grew on ticketed attendance, and owning the venue, tour or ticketing let each add food, merchandise and fees on top of the ticket.',
            signalText: 'Live Nation reported record third-quarter revenue of $10.1 billion.',
            sources: [
              { sourceName: 'The Hollywood Reporter', sourceUrl: 'https://www.hollywoodreporter.com/music/music-industry-news/live-nation-reports-10b-in-revenue-in-q3-2026-1236748784/' },
              { sourceName: 'UPI', sourceUrl: 'https://www.upi.com/Top_News/World-News/2026/11/03/korea-HYBE-BTS-record-revenue-3Q-world-tour/5901793696176/' },
              { sourceName: 'IQ Magazine', sourceUrl: 'https://www.iqmagazine.com/2026/11/residencies-lift-msg-ent-q3-revenue-37-to-217m/' }
            ],
            publishedDate: '2026-11-05'
          },
          {
            order: 15,
            tag: 'Restructuring',
            section: 'entertainment',
            accentText: '20%',
            headline: 'Disney Plans Several Thousand Layoffs, Seeks Cost Cuts Up To 20%',
            emailSummary: '<strong>Disney</strong> plans to cut several thousand jobs, and some managers have been asked to reduce costs by up to <strong>20%</strong>, people familiar with the matter told CNBC. It is the latest round under CEO <strong>Josh D\'Amaro</strong>, after up to 1,000 cuts in April, about 300 in September and an early retirement program in August. Disney had about 231,000 employees at the end of fiscal 2025 and reports fiscal Q4 earnings Nov. 17.',
            whyItMatters: 'Disney joins Netflix and Skydance in cutting staff, as the largest studios prioritize margins over headcount.',
            signalText: 'Disney plans to cut several thousand jobs.',
            sourceName: 'CNBC',
            sourceUrl: 'https://www.cnbc.com/2026/11/03/disney-layoffs-cost-cuts.html',
            publishedDate: '2026-11-03'
          },
          {
            order: 16,
            tag: 'IP Partnership',
            section: 'entertainment',
            accentText: 'Dec. 14–15',
            headline: 'Disney And WWE Expand Partnership With Two-Day Orlando Takeover',
            emailSummary: '<strong>WWE</strong> and <strong>Disney</strong> expanded their partnership with a two-day takeover of ESPN Wide World of Sports Complex near Orlando on Dec. 14-15: the first <strong>John Cena Classic</strong>, streaming on Netflix as a special Raw, and an <strong>"Avengers: Doomsday"</strong>-themed Worlds Collide with stars from WWE, NXT and AAA ahead of the film\'s Dec. 18 release. WWE will also sell Avengers co-branded title belts at select Disney stores.',
            whyItMatters: 'A relationship that began in 2025 with WWE Premium Live Events on the ESPN App now covers IP co-branding, merchandise and live events tied to a Marvel release.',
            signalText: 'WWE will stage an Avengers: Doomsday-themed event at Disney\'s ESPN Wide World of Sports Complex.',
            sourceName: 'The Hollywood Reporter',
            sourceUrl: 'https://www.hollywoodreporter.com/business/business-news/disney-wwe-expanded-partnership-john-cena-classic-doomsday-1236746586/',
            publishedDate: '2026-11-03'
          },
          {
            order: 17,
            tag: 'Streaming',
            section: 'entertainment',
            accentText: '4 parts',
            headline: 'Justin Timberlake Sets Four-Part Tell-All Docuseries On Apple TV',
            emailSummary: '<strong>Justin Timberlake</strong> will release a four-part docuseries on <strong>Apple TV</strong> in December, described as a "tell-all" and directed by <strong>Fisher Stevens</strong>, three sources told Variety. One source said it features <strong>Janet Jackson</strong> discussing the 2004 Super Bowl "wardrobe malfunction." Timberlake\'s relationship with Apple dates to the 2021 film "Palmer."',
            whyItMatters: 'Streamers keep commissioning artist-access documentaries, which draw music audiences to the platform and can revive interest in an artist\'s catalog during a quiet period.',
            signalText: 'Apple TV will release a four-part Justin Timberlake docuseries in December.',
            sourceName: 'Variety',
            sourceUrl: 'https://variety.com/2026/music/news/justin-timberlake-apple-docuseries-janet-jackson-1236937847/',
            publishedDate: '2026-11-02'
          }
        ]
      }
    ]
  },

  // OCTOBER 2026
  {
    slug: 'october-2026',
    isCurrent: false,
    monthLabel: 'October 2026',
    editionTag: 'Sports · Entertainment · IP · Capital',
    publishedDate: '2026-11-01',
    dateRange: 'September 28 – November 1, 2026',
    introLine: 'Week one of October: NHL valuations climbed as the Islanders sold a stake at $3 billion and Rogers completed its C$4.35 billion buyout of MLSE, Fanatics beat back three antitrust lawsuits, Brazil banned sports betting and hit Flutter\'s stock, Michael Jordan memorabilia set back-to-back records at Joopiter, the Senate passed the Protect College Sports Act, and Paramount\'s Warner Bros. Discovery merger closed as Paramount Skydance, while Mattel changed CEOs amid takeover buzz, Nike deepened its restructuring, and AAA brought a TV taping to León, Guanajuato. Week two brought a $300 million lifeline for bankrupt LIV Golf as Jon Rahm walked away, record WNBA attendance and the Valkyries\' $100 million revenue milestone, climbing NBA valuations alongside its European league push, Crystal Palace seeking fresh investment, RedBird adding another $4 billion to the Paramount-Skydance bet, and Prime Video locking up exclusive global Emmy Awards streaming rights, while Lucha Libre AAA announced Héroes Inmortales for October 24 in Mexico City and the Hello Kitty & Friends Fun Run took place in CDMX. Week three brought court approval for LIV Golf\'s restructuring as Jon Rahm walked away with nothing more, Las Vegas NBA expansion bids near $12 billion alongside a record $14 million Jordan jersey, a WNBA Finals ticket surge, F1\'s 10-year Rwanda deal, record $65.8 billion global sports media rights, and the ATP\'s $350 million player-pay plan, while Netflix and Universal Music cut staff, Getty Images moved to go private through bankruptcy, and the Kings Cup México finals and AAA\'s Héroes Inmortales were both set for October 24. Week four brought Arctos into the Falcons as the NFL partnered with General Atlantic and opened talks with Blackstone and Apollo, Apollo\'s path to 16% of the Yankees as Hal Steinbrenner ruled out a sale, a KKR founder-backed group buying 42% of Valencia at €1.25 billion, FIFA\'s tender for 2030 World Cup U.S. rights, the first Women\'s Club World Cup set for the U.S. in 2028, a Ticketmaster deal opening NFL resale to rivals, Hearst refusing to sell its ESPN stake, rising NFL viewership and a smooth Paris game, the Dakar Rally leaving Saudi Arabia, a Jaguars fan memorial, robot athletes and a $15 million International Dance League round, while Netflix, Peacock and Spotify posted strong third quarters, Elon Musk put $1 billion into Skydance as Bose bought Skullcandy, Spotify launched paid podcast memberships, Goldman Sachs forecast music revenue nearly doubling by 2035, the Elizabeth Holmes documentary became a box office hit, Justin Bieber\'s SKYLRK opened in Seoul, Atlético Parceros and Peluche Caligari won the Kings and Queens Cup México, and every AAA champion retained on night one of Héroes Inmortales. Week five brought Lakers minority stakes starting at $250 million as Mark Walter sought more than $700 million for the Sparks, the NBA\'s prediction-market deals with Kalshi and Polymarket, the Brewers\' first World Series title amid a 25% viewership drop, Viessmann\'s stake in FC Bayern, Generali\'s record $725 million San Siro naming rights deal, a record $2.2 million Kobe Bryant high school jersey, UNA\'s curling investment and Flash Sports\' Lanka Premier League revenue, the Women\'s Final Four\'s $71.5 million impact on Phoenix, Kane and Putellas winning the Ballon d\'Or with Camberos and Quiñones in the rankings, and Gen Z\'s shift to run clubs, while Skydance opened buyouts and was paid by Texas Tech to film its docuseries, RedBird and Sound Ventures formed a $1 billion partnership, UMG grew Q3 revenue 12%, Prime Video released an AI-made series, and Yeti launched performance apparel.',
    issues: [

      // WEEK 5
      {
        slug: 'week-5-october-2026',
        issueNumber: '5',
        weekLabel: 'Week 5',
        dateRange: 'October 26 – November 1, 2026',
        publishedDate: '2026-11-01',
        issueTitle: 'Week 5 — October 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Buyers paid record prices to attach themselves to sports properties — Generali\'s $725 million for the new San Siro\'s name, Lakers minority stakes starting at $250 million, Mark Walter asking more than double the WNBA record for the Sparks — while Skydance opened buyouts, World Series viewership fell 25% and the NBA brought prediction markets inside the league.',
        shareText: 'Lakers stakes from $250M, the Sparks at $700M+, the NBA\'s Kalshi and Polymarket deals, the Brewers\' first title, a record $725M for San Siro naming rights, Viessmann into FC Bayern, Kane and Putellas win the Ballon d\'Or, Skydance buyouts, UMG\'s Q3 and Prime Video\'s AI-made series — Week 5 October · Fillip.',
        coreSignal: 'This week, money ran toward association. Generali paid a record $725 million to put its name on Milan\'s new stadium, Texas Tech paid Skydance $999,999 to be filmed, investors lined up at $250 million apiece for slivers of the Lakers, and a 1995 high school jersey sold for $2.2 million. None of it waited for audiences to grow: World Series viewership fell 25% and Skydance opened staff buyouts. Being attached to a proven sports property is something buyers now pay a premium for, and the owners of those properties hold the leverage.',
        latamAngle: 'Mexico\'s footprint at this year\'s Ballon d\'Or came from two very different places. Scarlett Camberos finished 21st in the women\'s ranking, the first Mexican player ever to appear on that list, while playing for Club América after a season of 27 goals, a Clausura title and MVP honors at the first W Concacaf Champions Cup. Julián Quiñones finished 28th, the first Mexican in the men\'s top 30 since Guillermo Ochoa, on the strength of 33 goals in 31 Saudi league matches. One built her case inside Mexico\'s domestic league after leaving it in 2023; the other built his abroad. Both put Mexican players on football\'s biggest individual stage in the same year.',
        ecosystemNews: [],
        stories: [
          {
            order: 1,
            tag: 'Ownership',
            section: 'sports',
            accentText: '$250M',
            headline: 'Lakers Minority Stakes Start At $250M As Walter Shops Sparks',
            emailSummary: '<strong>Josh Kushner</strong> and <strong>Bob Iger</strong> are offering minority stakes in the Los Angeles Lakers starting at <strong>$250 million</strong> apiece, with sources putting the range at $250 million to $300 million, after agreeing over the summer to buy the team from Mark Walter at a record <strong>$12.5 billion</strong> valuation. Kushner would be majority owner, with Iger running day-to-day operations, while the Buss family fights in court over its 17.8% stake. Separately, <strong>Walter</strong> is reportedly seeking more than <strong>$700 million</strong> for the WNBA\'s Los Angeles Sparks and their new practice facility, more than double the league\'s record franchise sale of $300 million.',
            whyItMatters: 'Selling minority slices quickly after a record purchase is how buyers fund trophy deals, and the NBA recently revised its private equity rules so a firm and its executives can invest at the same time.',
            signalText: 'Josh Kushner and Bob Iger are selling Lakers minority stakes starting at $250 million each.',
            sources: [
              { sourceName: 'Front Office Sports', sourceUrl: 'https://frontofficesports.com/article/josh-kushner-bob-iger-shopping-lakers-stakes-starting-at-250-million/' },
              { sourceName: 'Bloomberg', sourceUrl: 'https://www.bloomberg.com/news/articles/2026-10-23/mark-walter-is-seeking-to-sell-the-wnba-s-los-angeles-sparks' }
            ],
            publishedDate: '2026-10-30'
          },
          {
            order: 2,
            tag: 'Betting',
            section: 'sports',
            headline: 'NBA Names Kalshi And Polymarket Its Preferred Prediction Market Platforms',
            emailSummary: 'The <strong>NBA</strong> partnered with <strong>Kalshi</strong> and <strong>Polymarket</strong>, making them its preferred prediction market platforms with access to official league data and the right to use league marks. The deals give the league more influence over which markets are offered, information sharing and a memorandum of understanding with the <strong>CFTC</strong>, and the NBA also expanded its existing <strong>DraftKings</strong> agreement to cover DraftKings\' prediction-market product. The NBA follows the <strong>NHL</strong> and <strong>MLB</strong>, which already partner with both platforms, even as New York, where the league is headquartered, sues prediction markets over alleged illegal sports betting.',
            whyItMatters: 'With three of the four major U.S. leagues now licensing data and marks to prediction markets, these platforms are becoming an official league revenue line while their legality is still being fought in court.',
            signalText: 'The NBA signed partnerships with prediction markets Kalshi and Polymarket.',
            sourceName: 'ESPN',
            sourceUrl: 'https://www.espn.com/nba/story/_/id/50280364/nba-prediction-markets-kalshi-polymarket-partnership',
            publishedDate: '2026-10-26'
          },
          {
            order: 3,
            tag: 'Media Rights',
            section: 'sports',
            accentText: '11.83M',
            headline: 'Brewers Win First Title As World Series Viewership Falls 25%',
            emailSummary: 'The <strong>Milwaukee Brewers</strong> beat the Tampa Bay Rays 4–1 to win the first World Series in franchise history, the first Series since 1991 between two bottom-half payroll teams, with a management lockout likely to start December 2. The Series averaged <strong>11.83 million</strong> viewers, nearly <strong>25%</strong> below 2025 and 2024, and Game 3 drew 8.33 million, the lowest in Nielsen\'s current measurement era. Under the collective bargaining agreement, the Brewers take <strong>36%</strong> of the postseason players\' pool and the Rays 24%, a pool funded by 60% of gate receipts from a set number of games per round.',
            whyItMatters: 'A small-market final drew far fewer viewers than the Dodgers-led Series before it, a weaker audience number to carry into labor talks over a salary cap.',
            signalText: 'The 2026 World Series averaged 11.83 million viewers, down nearly 25% from 2025.',
            sources: [
              { sourceName: 'CBS News', sourceUrl: 'https://www.cbsnews.com/news/world-series-milwaukee-brewers-defeat-tampa-bay-rays/' },
              { sourceName: 'Yahoo Sports', sourceUrl: 'https://sports.yahoo.com/articles/mlb-world-series-viewership-dropped-210952641.html' },
              { sourceName: 'The Sporting Page', sourceUrl: 'https://thesportingpage.com/how-mlb-playoff-shares-work-who-gets-paid-after-the-world-series/' }
            ],
            publishedDate: '2026-10-29'
          },
          {
            order: 4,
            tag: 'Ownership',
            section: 'sports',
            accentText: '6.7%',
            headline: 'Viessmann Takes Final Outside Stake In FC Bayern München AG',
            emailSummary: '<strong>Viessmann Generations Group</strong> will become a shareholder of <strong>FC Bayern München AG</strong>, acquiring the last available equity stake, originally 5%, through a capital increase that leaves it with just under <strong>6.7%</strong>. The club association, FC Bayern München eV, keeps <strong>70%</strong> as its statutes require, and the three other minority shareholders will each hold just under 7.8%. CEO <strong>Max Viessmann</strong> is expected to join an expanded ten-member supervisory board, building on a brand partnership that began in 2018.',
            whyItMatters: 'Bayern raised new equity without giving up control, using a long-time sponsor as the investor rather than outside financial capital.',
            signalText: 'Viessmann Generations Group is acquiring just under 6.7% of FC Bayern München AG.',
            sourceName: 'FC Bayern',
            sourceUrl: 'https://fcbayern.com/en/news/2026/10/viessmann-generations-group-to-become-a-shareholder-in-fc-bayern-muenchen-ag',
            publishedDate: '2026-10-26'
          },
          {
            order: 5,
            tag: 'Sponsorship',
            section: 'sports',
            accentText: '$725M',
            headline: 'Generali Pays Record $725M For New San Siro Naming Rights',
            emailSummary: 'Insurer <strong>Generali Group</strong> signed a 20-year naming rights deal worth <strong>$725 million</strong> (€650 million) for the stadium AC Milan and Inter are building to replace San Siro. That beats the two previous records, both also 20-year deals: SoFi\'s <strong>$625 million</strong> for Stan Kroenke\'s Los Angeles stadium and Crypto.com\'s <strong>$700 million</strong> for the Lakers\' and Kings\' arena. Generali Stadium is expected to open in 2031 with 71,500 seats, including 13,000 premium seats.',
            whyItMatters: 'A European football venue now holds the naming rights record outright, in a league where more than half of Serie A clubs play in stadiums at least 90 years old.',
            signalText: 'Generali agreed to pay $725 million over 20 years to name Milan\'s new stadium.',
            sourceName: 'Sportico',
            sourceUrl: 'https://www.sportico.com/business/sponsorship/2026/milan-soccer-stadium-generali-san-siro-1234956937/',
            publishedDate: '2026-10-29'
          },
          {
            order: 6,
            tag: 'Memorabilia',
            section: 'sports',
            accentText: '$2.2M',
            headline: 'Kobe Bryant\'s High School Jersey Sells For Record $2.2M',
            emailSummary: '<strong>Sotheby\'s</strong> sold <strong>Kobe Bryant\'s</strong> game-worn Lower Merion High School uniform for <strong>$2.2 million</strong>, a world record for a high school basketball jersey at auction. It beats the <strong>$1.3 million</strong> paid in 2024 for LeBron James\' St. Vincent-St. Mary jersey. The lot drew 26 bids from seven bidders, and the same uniform sold for <strong>$51,400</strong> in 2013.',
            whyItMatters: 'A jersey that sold for $51,400 in 2013 is now a $2.2 million asset, showing how fast top-end sports memorabilia has appreciated.',
            signalText: 'Kobe Bryant\'s high school jersey sold for $2.2 million at Sotheby\'s.',
            sourceName: 'Hypebeast',
            sourceUrl: 'https://hypebeast.com/2026/10/kobe-bryant-game-worn-lower-merion-high-school-jersey-record-2-2-million-usd-sale-sothebys-news',
            publishedDate: '2026-10-30'
          },
          {
            order: 7,
            tag: 'Emerging Leagues',
            section: 'sports',
            accentText: '25%',
            headline: 'UNA Buys Into Curling As Lanka Premier League Lifts Flash',
            emailSummary: '<strong>UNA Sports Group</strong> led an eight-figure round in <strong>The Curling Group</strong>, owner of the franchise-based Rock League, taking roughly <strong>25%</strong> and a board seat, after earlier buying both New York franchises in the X Games League. The Curling Group, which signed media deals with CBC and ESPN after its April launch, had been looking to raise up to $25 million. Separately, <strong>Flash Sports & Media</strong> reported preliminary third-quarter revenue of about <strong>$6.2 million</strong>, driven by Lanka Premier League Season 6, against $44,318 in the second quarter.',
            whyItMatters: 'Investors are targeting startup leagues where they can get board seats or control, with UNA saying upside is compressed in the big five U.S. leagues.',
            signalText: 'UNA Sports Group took a roughly 25% stake in The Curling Group.',
            sources: [
              { sourceName: 'Sportico', sourceUrl: 'https://www.sportico.com/business/finance/2026/una-sports-curling-group-rock-league-investment-1234956792/' },
              { sourceName: 'Yahoo Finance', sourceUrl: 'https://finance.yahoo.com/media-advertising/articles/flash-sports-media-holdings-reports-120500959.html' }
            ],
            publishedDate: '2026-10-29'
          },
          {
            order: 8,
            tag: 'Women\'s Sports',
            section: 'sports',
            accentText: '$71.5M',
            headline: 'Phoenix Women\'s Final Four Generated $71.5M In Economic Impact',
            emailSummary: 'The 2026 NCAA <strong>Women\'s Final Four</strong> in Phoenix generated <strong>$71.5 million</strong> in economic impact, according to an Arizona State University study. It added $42.2 million to Arizona\'s GDP and $4 million in tax revenue, and brought more than 27,000 out-of-state visitors. The figure is well below the <strong>$429 million</strong> from the Men\'s Final Four the year before, held at a much larger venue, and less than half the $149 million Implan forecast right after the event.',
            whyItMatters: 'Host cities use studies like this to justify bidding for women\'s events, and Phoenix was just named one of seven finalists to host again between 2032 and 2036.',
            signalText: 'The 2026 Women\'s Final Four generated $71.5 million in economic impact for Phoenix.',
            sourceName: 'Axios',
            sourceUrl: 'https://www.axios.com/local/phoenix/2026/10/29/phoenix-womens-final-four-economic-impact',
            publishedDate: '2026-10-29'
          },
          {
            order: 9,
            tag: 'Football',
            section: 'sports',
            accentText: '28 points',
            headline: 'Kane, Putellas Win Ballon d\'Or; Two Mexicans Crack Top 30',
            emailSummary: '<strong>Harry Kane</strong> won the men\'s Ballon d\'Or with 1,055 points to Kylian Mbappé\'s 1,027, a <strong>28-point</strong> margin and the first win by an English player since Michael Owen in 2001. <strong>Alexia Putellas</strong> won the women\'s award for a record-equalling third time, keeping it with Spanish players for a sixth straight year. Mexico\'s <strong>Scarlett Camberos</strong> of Club América finished 21st, the first Mexican on the women\'s list, and <strong>Julián Quiñones</strong> finished 28th, the first Mexican in the men\'s top 30 since Guillermo Ochoa.',
            whyItMatters: 'Ballon d\'Or recognition raises a player\'s commercial profile, and this year it reached two Mexican players, one of them playing in Mexico\'s domestic league.',
            signalText: 'Harry Kane won the 2026 Ballon d\'Or by 28 points over Kylian Mbappé.',
            sources: [
              { sourceName: 'BBC Sport', sourceUrl: 'https://www.bbc.com/sport/football/articles/cqp9gky38lj3o' },
              { sourceName: 'BBC Sport', sourceUrl: 'https://www.bbc.com/sport/football/articles/c6073yeg52xeo' },
              { sourceName: 'El Informador', sourceUrl: 'https://www.informador.mx/deportes/scarlett-camberos-se-ubica-en-el-lugar-21-del-balon-de-oro-femenino-2026-20261026-0076.html' },
              { sourceName: 'Récord', sourceUrl: 'https://www.record.com.mx/historia/julian-quinones-termina-lugar-28-balon-oro-2026-2026102616584391654' }
            ],
            publishedDate: '2026-10-26'
          },
          {
            order: 10,
            tag: 'Participation',
            section: 'sports',
            accentText: '950,000',
            headline: 'Gen Z Shifts Spending From Bars To Run Clubs And Leagues',
            emailSummary: 'About <strong>12,000</strong> people paid entry fees of roughly $70 to $250 to run a <strong>Diplo\'s Run Club</strong> 5K in Queens. Recreational league operator <strong>Volo Sports</strong> is on track for <strong>950,000</strong> player registrations this year, up about 34% from 2025 and almost 500% from 2019. A Bank of America report found Gen Z and millennial fitness spending rose faster than bar spending in early 2026.',
            whyItMatters: 'Paid participation events are taking spending that used to go to nightlife, creating a business built on young people playing sports rather than watching them.',
            signalText: 'Volo Sports is on track for 950,000 player registrations in 2026.',
            sourceName: 'CNBC',
            sourceUrl: 'https://www.cnbc.com/2026/10/30/gen-z-diplo-run-club.html',
            publishedDate: '2026-10-30'
          },
          {
            order: 11,
            tag: 'Entertainment & IP',
            section: 'entertainment',
            accentText: '$6B',
            headline: 'Skydance Offers Buyouts As Texas Tech Pays It To Film',
            emailSummary: '<strong>David Ellison</strong> and <strong>Ynon Kreiz</strong> told Skydance staff the company will move to a five-day office policy and offer a <strong>voluntary buyout program</strong>, an early step toward its targeted <strong>$6 billion</strong> in operational efficiencies. Separately, Sportico reported that <strong>Texas Tech</strong> agreed to pay Skydance Sports <strong>$999,999</strong> to produce <em>The Program</em>, a Paramount+ docuseries about its football team, staying just under the $1 million threshold that would have required Board of Regents approval. That reverses the usual arrangement: Campfire paid LSU $1 million for <em>The Money Game</em>, and Michigan reportedly received $2.25 million for <em>All or Nothing</em>.',
            whyItMatters: 'Skydance is cutting costs inside the merged company while getting schools to pay for the sports content it owns and distributes.',
            signalText: 'Skydance launched a voluntary employee buyout program.',
            sources: [
              { sourceName: 'The Hollywood Reporter', sourceUrl: 'https://www.hollywoodreporter.com/business/business-news/skydance-employee-buyout-program-cost-savings-begin-1236740140/' },
              { sourceName: 'Sportico', sourceUrl: 'https://www.sportico.com/leagues/college-sports/2026/texas-tech-football-documentary-series-agreement-skydance-1234956850/' }
            ],
            publishedDate: '2026-10-26'
          },
          {
            order: 12,
            tag: 'Investment',
            section: 'entertainment',
            accentText: '$1B',
            headline: 'RedBird And Sound Ventures Form $1B Tech And Media Partnership',
            emailSummary: 'Gerry Cardinale\'s <strong>RedBird Capital Partners</strong> and Guy Oseary\'s <strong>Sound Ventures</strong> will invest <strong>$1 billion</strong> together in emerging platforms where tech, media and culture meet. RedBird, which manages over $21 billion and is a large Skydance investor, will also draw on RedBird X, its AI investment platform. Sound Ventures, with over $2 billion in assets, was an early investor in Anthropic and OpenAI.',
            whyItMatters: 'A sports-and-media investor is teaming up with a music manager\'s venture firm to back tech companies, giving entertainment capital a direct path into AI.',
            signalText: 'RedBird and Sound Ventures formed a $1 billion investment partnership.',
            sourceName: 'Deadline',
            sourceUrl: 'https://deadline.com/2026/10/redbird-capital-guy-oseary-sound-ventures-investment-partnership-1237208067/',
            publishedDate: '2026-10-29'
          },
          {
            order: 13,
            tag: 'Earnings',
            section: 'entertainment',
            accentText: '$3.78B',
            headline: 'UMG Q3 Revenue Rises 12% As Grainge Targets AI Slop',
            emailSummary: '<strong>Universal Music Group</strong> posted third-quarter revenue of <strong>€3.39 billion</strong> (about $3.78 billion), up nearly 12%, helped by its acquisition of <strong>Downtown Music</strong>. Subscription revenue grew 18% to about $2 billion, while merchandise fell 4.6% on fewer major tours. CEO <strong>Lucian Grainge</strong> said AI slop "degrades the fan experience" and argued it should be paid out less than music by real artists, two weeks after layoffs that included Def Jam CEO Tunji Balogun.',
            whyItMatters: 'The largest record company is pushing streaming platforms to pay AI-generated music less, which would change how royalty pools are split.',
            signalText: 'Universal Music Group\'s third-quarter revenue rose nearly 12% to €3.39 billion.',
            sourceName: 'The Hollywood Reporter',
            sourceUrl: 'https://www.hollywoodreporter.com/music/music-industry-news/universal-music-group-q3-earnings-1236742726/',
            publishedDate: '2026-10-29'
          },
          {
            order: 14,
            tag: 'Streaming',
            section: 'entertainment',
            headline: 'Prime Video Releases Castle Walls, An AI-Made Turkish Series',
            emailSummary: '<strong>Prime Video</strong> released <em>Castle Walls</em>, a two-episode melodrama from Turkish producer <strong>Ay Yapım</strong> with much of the visual work done by AI, globally alongside its conventional series and films. Amazon has also acquired an AI-generated spinoff film of Ay Yapım\'s crime series <em>Çukur</em>. Antonio Banderas\' upcoming film <em>Cortés</em> is betting AI can make an expensive-looking production affordable.',
            whyItMatters: 'A major streamer is now putting AI-made content in front of a global audience under its own brand, not only using AI behind the scenes.',
            signalText: 'Prime Video released an AI-made series globally.',
            sourceName: 'The Ankler',
            sourceUrl: 'https://theankler.com/amazon-has-tvs-first-fully-ai-made-series-theres-no-going-back/',
            publishedDate: '2026-10-27'
          },
          {
            order: 15,
            tag: 'Brand Extension',
            section: 'entertainment',
            accentText: '$180–$400',
            headline: 'Yeti Expands Beyond Coolers With $180–$400 Performance Apparel Line',
            emailSummary: '<strong>Yeti</strong> launched its first technical apparel capsule, with men\'s and women\'s outerwear and layering pieces priced from <strong>$180 to $400</strong>. VP of Product Creation <strong>Trent Bush</strong> said the idea came from the branded caps Yeti gave customers who bought coolers. The company plans to add more styles and colorways.',
            whyItMatters: 'Durable-goods brands struggle with repeat purchases, and apparel gives Yeti a category its community buys again and again.',
            signalText: 'Yeti launched a performance apparel line priced from $180 to $400.',
            sourceName: 'WWD',
            sourceUrl: 'https://wwd.com/fashion-news/activewear/yeti-performance-apparel-trent-bush-1239393972/',
            publishedDate: '2026-10-30'
          }
        ]
      },

      // WEEK 4
      {
        slug: 'week-4-october-2026',
        issueNumber: '4',
        weekLabel: 'Week 4',
        dateRange: 'October 19–25, 2026',
        publishedDate: '2026-10-25',
        issueTitle: 'Week 4 — October 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Institutional money kept buying in without taking over — the NFL let Arctos into the Falcons and opened talks with Blackstone and Apollo, Apollo built toward 16% of the Yankees and a KKR founder-backed group took 42% of Valencia — while Netflix, Peacock and Spotify posted profitable quarters and FIFA put the 2030 World Cup\'s U.S. rights up for bid.',
        shareText: 'The NFL opens to Arctos, General Atlantic and Blackstone, Apollo\'s path to 16% of the Yankees, Valencia at €1.25B, FIFA\'s 2030 U.S. rights tender, the first Women\'s Club World Cup, Dakar leaves Saudi Arabia, strong Q3s for Netflix, Peacock and Spotify, Musk\'s $1B into Skydance — plus the Kings Cup México champions and AAA\'s Héroes Inmortales — Week 4 October · Fillip.',
        coreSignal: 'This was a week of capital entering through the minority door. Arctos took 7.5% of the Falcons, Apollo built toward 16% of the Yankees, a KKR founder-backed group bought 42% of Valencia, and Elon Musk wrote a $1 billion check into Skydance — and in every case the controlling owner stayed put. Steinbrenner said he isn\'t selling, Hearst said it isn\'t selling ESPN, and Meriton kept its Valencia majority. Owners want institutional money for stadiums, succession and debt; they just don\'t want to hand over the keys.',
        ecosystemNews: [
          {
            headline: 'Atlético Parceros And Peluche Caligari Win Kings And Queens Cup México',
            body: 'The Kings Cup México 2026 has its champions. Atlético Parceros, co-presided by James Rodríguez and Pelicanger, beat Los Chamos 6–4 at El Domo UIC in Mexico City, with Marlon Ramírez scoring seven goals across six matches. In the Queens Cup, Peluche Caligari beat América Femenil 6–4 to claim a historic title for the club\'s women\'s side.',
            sources: [
              { sourceName: 'Récord', sourceUrl: 'https://www.record.com.mx/historia/atletico-parceros-conquista-la-kings-cup-y-peluche-caligari-reina-en-la-queens-cup-2026102502371072692' }
            ]
          },
          {
            headline: 'Every Champion Retains On Night One Of AAA Héroes Inmortales',
            body: 'Night one of Lucha Libre AAA\'s Héroes Inmortales saw every champion who put a title on the line walk out with it. Los Perros del Mal kept the World Trios titles against La Parka, Mr. Iguana and Niño Hamburguesa, La Catalina retained the Reina de Reinas title against Flammer and La Hiedra, and El Grande Americano held the Mega Championship against Dominik Mysterio with help from Rey Mysterio.',
            sources: [
              { sourceName: 'Dos Dos Solo Dos', sourceUrl: 'https://dosdossolodos.com/2026/10/25/resultados-aaa-heroes-inmortales-2026-noche-1/' }
            ]
          }
        ],
        stories: [
          {
            order: 1,
            tag: 'Private Equity',
            section: 'sports',
            accentText: '7.5%',
            headline: 'NFL Opens Wider To Institutional Capital As Arctos Joins Falcons',
            emailSummary: 'NFL owners approved <strong>Arctos</strong> buying <strong>7.5%</strong> of the Atlanta Falcons, with a further 2.5% subject to a later vote; a previous report put a 10% stake at a <strong>$10.6 billion</strong> valuation. At the same October meeting, clubs approved a global strategic partnership between <strong>General Atlantic</strong> and <strong>32 Equity</strong>, the league\'s investment arm, to pursue growth investments across the sports industry. Separately, <strong>Blackstone</strong> and an <strong>Apollo</strong> unit are in early talks with the NFL about becoming approved investors eligible to buy minority team stakes.',
            whyItMatters: 'The NFL is widening the pool of institutional money it lets in at both team and league level, as owners use private capital to fund stadium projects and estate planning.',
            signalText: 'NFL owners approved Arctos buying a 7.5% stake in the Atlanta Falcons.',
            sources: [
              { sourceName: 'NBC Sports', sourceUrl: 'https://www.nbcsports.com/nfl/profootballtalk/rumor-mill/news/owners-approve-arctos-purchasing-a-limited-stake-in-the-falcons' },
              { sourceName: 'General Atlantic', sourceUrl: 'https://www.generalatlantic.com/media-article/general-atlantic-and-nfls-32-equity-announce-global-strategic-partnership/' },
              { sourceName: 'Yahoo Finance', sourceUrl: 'https://finance.yahoo.com/media-advertising/articles/nfl-weighs-letting-blackstone-apollo-193653287.html' }
            ],
            publishedDate: '2026-10-20'
          },
          {
            order: 2,
            tag: 'Ownership',
            section: 'sports',
            accentText: '$2.6B',
            headline: 'Steinbrenner Says Apollo\'s $2.6B Yankees Deal Is Not A Sale',
            emailSummary: 'Yankees owner <strong>Hal Steinbrenner</strong> said the team\'s <strong>$2.6 billion</strong> investment from <strong>Apollo Global Management</strong> is "not a precursor to fully selling the team." A league source said the deal gives Apollo an <strong>8%</strong> stake plus another 8% in preferred stock that converts in four years, bringing it to <strong>16%</strong>. Apollo Sports Capital CEO <strong>Al Tylis</strong> joined the Yankee Global Enterprises board, and the New York Post has reported the deal values the team at well over <strong>$12 billion</strong>.',
            whyItMatters: 'MLB raised its private equity ownership cap to 20% this year, and the Yankees used that room to lock in long-term financing and plan their succession without giving up control.',
            signalText: 'Apollo will own up to 16% of the Yankees through its $2.6 billion investment.',
            sourceName: 'RealGM',
            sourceUrl: 'https://baseball.realgm.com/wiretap/61467/Hal-Steinbrenner-Rules-Out-Selling-Yankees-After-$26B-Apollo-Deal',
            publishedDate: '2026-10-21'
          },
          {
            order: 3,
            tag: 'Valuation',
            section: 'sports',
            accentText: '€1.25B',
            headline: 'KKR Founder-Backed Group Buys 42% Of Valencia At €1.25B',
            emailSummary: '<strong>Pitchwise Holdings</strong>, a consortium of family offices and institutional investors backed by KKR co-founders <strong>George Roberts</strong> and <strong>Henry Kravis</strong> and led by sports executives <strong>Ann Rodríguez</strong> and <strong>Corey Woolfolk</strong>, agreed to buy a <strong>42%</strong> stake in Valencia CF from majority owner Meriton Holdings. The deal gives the club an enterprise value of <strong>€1.25 billion</strong> ($1.4 billion), and the group will inject <strong>€100 million</strong> of fresh capital. Meriton keeps its majority and Kiat Lim stays on as chairman.',
            whyItMatters: 'A large minority stake paired with €100 million of new capital lets Valencia bring in U.S. institutional money without changing who controls the club.',
            signalText: 'A KKR founder-backed group agreed to buy 42% of Valencia at a €1.25 billion valuation.',
            sourceName: 'Reuters',
            sourceUrl: 'https://es-us.noticias.yahoo.com/deportes/valencia-cf-anuncia-grupo-respaldado-125913800.html',
            publishedDate: '2026-10-23'
          },
          {
            order: 4,
            tag: 'Media Rights',
            section: 'sports',
            accentText: '$1.5B–$2B',
            headline: 'FIFA Opens Bidding For 2030 World Cup U.S. Media Rights',
            emailSummary: 'FIFA launched its tender for the <strong>2030</strong> men\'s World Cup U.S. media rights, with an option to add <strong>2034</strong>, and wants bids by <strong>November 19</strong> and a partner chosen before year-end. YouTube, Netflix, Amazon and Disney have shown interest, and some executives expect <strong>$1.5 billion to $2 billion</strong>, compared with the <strong>$425 million</strong> Fox paid for 2026. Unlike in Spain, where <strong>Netflix</strong> already holds the 2030 rights and a free-to-air broadcaster shows at least one game a day, FIFA wants the U.S. English- and Spanish-language rights sold together for the first time, to a single partner or a joint streamer-broadcaster bid. If a streamer wins, FIFA will guarantee some free matches through sublicensing or a free tier.',
            whyItMatters: 'Bundling English and Spanish rights ends the Fox-Telemundo split and lets one bidder, possibly a streamer, own the entire U.S. World Cup audience, even with European and Saudi time zones working against primetime.',
            signalText: 'FIFA launched its tender for the 2030 men\'s World Cup U.S. media rights.',
            sourceName: 'CNBC',
            sourceUrl: 'https://www.cnbc.com/2026/10/22/fifa-launches-tender-of-us-world-cup-media-rights-for-2030.html',
            publishedDate: '2026-10-22'
          },
          {
            order: 5,
            tag: 'Women\'s Sports',
            section: 'sports',
            accentText: '19 Teams',
            headline: 'U.S. To Host First Women\'s Club World Cup In 2028',
            emailSummary: 'FIFA confirmed the United States will host the inaugural <strong>Women\'s Club World Cup</strong> from <strong>January 5–30, 2028</strong>, a <strong>19-team</strong> tournament designed to echo the revamped men\'s Club World Cup and played every four years. <strong>Arsenal, Barcelona, Gotham, Club América, Corinthians, Naegohyang</strong> and Wuhan Jiangda have qualified, with 12 more clubs to be determined. FIFA chief women\'s football officer <strong>Sarai Bareman</strong> cited the U.S. hosting record, interest in women\'s football and elite infrastructure.',
            whyItMatters: 'FIFA is adding a second mid-season women\'s club competition anchored in the U.S. market, even after the Women\'s Super League called the scheduling potentially "catastrophic."',
            signalText: 'The United States will host the first Women\'s Club World Cup in January 2028.',
            sourceName: 'BBC Sport',
            sourceUrl: 'https://www.bbc.com/sport/football/articles/c6n9r7wgp9q0o',
            publishedDate: '2026-10-22'
          },
          {
            order: 6,
            tag: 'Ticketing',
            section: 'sports',
            accentText: '32 Teams',
            headline: 'NFL Keeps Ticketmaster On Top While Opening Resale To Rivals',
            emailSummary: 'NFL owners approved a new multiyear deal keeping <strong>Ticketmaster</strong> as the league\'s exclusive top-tier secondary partner and operator of the NFL Ticket Exchange. Under the model, called <strong>"Ticketing 3.0,"</strong> other authorized marketplaces will get access to season-ticket resale inventory from all <strong>32 teams</strong>, previously exclusive to Ticketmaster, and fans can list tickets once across several platforms. <strong>SeatGeek</strong> reportedly reached an agreement in principle for a new "gold" partner tier, and the NFL expects substantially more fee revenue than under the old deal.',
            whyItMatters: 'By trading exclusivity for wider distribution, the league expects to earn more from resale fees, or as the NFL put it, "more value through less exclusivity."',
            signalText: 'The NFL opened season-ticket resale from all 32 teams to Ticketmaster\'s competitors.',
            sourceName: 'TicketNews',
            sourceUrl: 'https://www.ticketnews.com/2026/10/ticketmaster-nfl-resale-competitors-access/',
            publishedDate: '2026-10-21'
          },
          {
            order: 7,
            tag: 'Media Ownership',
            section: 'sports',
            accentText: '18%',
            headline: 'Hearst Has "No Interest" In Selling Its ESPN Stake',
            emailSummary: 'Hearst president and CEO <strong>Steven Swartz</strong> said at an Axios conference that the company has "no interest in selling" its roughly <strong>18%</strong> stake in <strong>ESPN</strong>. Hearst bought 20% for about <strong>$170 million</strong> in 1990, and the stake was diluted when the NFL took 10% earlier this year. Based on the implied value of the NFL Media deal, ESPN is worth roughly $30 billion, putting Hearst\'s position at about <strong>$5.4 billion</strong>.',
            whyItMatters: 'Hearst is holding its ESPN position even as its own cable networks decline, a sign it expects more upside now that the NFL is a part-owner.',
            signalText: 'Hearst\'s CEO said the company has no interest in selling its ESPN stake.',
            sourceName: 'Awful Announcing',
            sourceUrl: 'https://awfulannouncing.com/espn/hearst-ceo-no-interest-selling-minority-stake.html',
            publishedDate: '2026-10-23'
          },
          {
            order: 8,
            tag: 'Viewership',
            section: 'sports',
            accentText: '17.0M',
            headline: 'NFL Viewership Runs Ahead Of Last Season Through Week 6',
            emailSummary: 'NFL Week 6 averaged <strong>17.0 million</strong> viewers, up 7% year-over-year and the highest Week 6 on record. Through six weeks, regular-season windows average <strong>18.5 million</strong>, up 2%, behind only 2015 and 2010 in the people-meter era. CBS\'s late doubleheader led the week with <strong>26.37 million</strong> viewers, and Amazon\'s Seahawks-Broncos <strong>Thursday Night Football</strong> drew 16.27 million, its largest Week 6 audience ever.',
            whyItMatters: 'Audiences are rising across broadcast networks and streaming alike, strengthening the NFL\'s case that its rights keep gaining value with every partner.',
            signalText: 'NFL Week 6 viewership averaged 17.0 million, up 7% year-over-year.',
            sourceName: 'Sports Media Watch',
            sourceUrl: 'https://www.sportsmediawatch.com/2026/10/nfl-viewership-increase-week-6-ratings-recap',
            publishedDate: '2026-10-22'
          },
          {
            order: 9,
            tag: 'International Games',
            section: 'sports',
            accentText: '78,488',
            headline: 'NFL\'s First Paris Game Goes Ahead Despite Nationwide Protests',
            emailSummary: 'The <strong>Pittsburgh Steelers</strong> beat the <strong>New Orleans Saints</strong> 16–10 before an announced crowd of <strong>78,488</strong> at Stade de France, the sixth of nine NFL international games this season. The game went ahead after more than 400,000 people protested across France on Saturday, and President Trump said the NFL "could have probably postponed" it. Commissioner <strong>Roger Goodell</strong> and both team owners met French President <strong>Emmanuel Macron</strong> at the Élysée Palace before the game.',
            whyItMatters: 'Playing as scheduled in Paris, with a near-full stadium and security assurances from both governments, shows the NFL treating its international expansion as a fixed commitment.',
            signalText: 'The NFL played its first Paris game before 78,488 fans at Stade de France.',
            sourceName: 'Front Office Sports',
            sourceUrl: 'https://frontofficesports.com/article/nfl-paris-game-steelers-saints-trump-protests/',
            publishedDate: '2026-10-25'
          },
          {
            order: 10,
            tag: 'Geopolitics',
            section: 'sports',
            headline: 'Dakar Rally Leaves Saudi Arabia As Attacks Disrupt Sports Calendar',
            emailSummary: 'Organizer <strong>Amaury Sport Organisation</strong> said the <strong>Dakar Rally 2027</strong>, scheduled for January 1–15, will not be held in Saudi Arabia "following recent developments in the region," calling the decision "exceptional and one-off"; the race returns for its 50th edition in 2028. Earlier in October, the Asian Tour postponed the <strong>$5 million PIF Saudi International</strong> and the UCI cancelled the <strong>Urban Cycling World Championships</strong> in Riyadh. The Saudi Pro League postponed three fixtures, FIFA postponed the FIFAe Finals, and the World Rally Championship dropped Saudi Arabia from its calendar.',
            whyItMatters: 'Saudi Arabia\'s strategy of buying a place on the global sports calendar now carries a security risk that organizers are pricing in by moving or postponing events.',
            signalText: 'The Dakar Rally 2027 will not be held in Saudi Arabia.',
            sources: [
              { sourceName: 'Reuters', sourceUrl: 'https://www.reuters.com/sports/dakar-rally-2027-will-not-be-held-saudi-arabia-organisers-say-2026-10-25/' },
              { sourceName: 'Yeni Şafak', sourceUrl: 'https://en.yenisafak.com/sports/saudi-arabia-cancels-cycling-championships-golf-event-amid-attacks-3724534' }
            ],
            publishedDate: '2026-10-25'
          },
          {
            order: 11,
            tag: 'Fan Experience',
            section: 'sports',
            accentText: '$5,904',
            headline: 'Jaguars Sell Memorial Spaces For Fans Outside New Stadium',
            emailSummary: 'The <strong>Jacksonville Jaguars</strong> named <strong>Eternal Fan</strong> their "official fan memories partner" for the <strong>904Ever Club</strong>, a roughly 14-by-14-foot memorial on the plaza of the team\'s new stadium, slated to open before the 2028 season. Fans can store memorabilia and sealed cremains, with tiers at <strong>$904</strong>, $2,904 and <strong>$5,904</strong>. Eternal Fan sets the prices, keeps the revenue, covers construction and operating costs, and pays the Jaguars annual fees for their brand marks.',
            whyItMatters: 'The team collects licensing fees from a brand-new revenue category without carrying the cost, and Eternal Fan is already pitching other NFL and college programs.',
            signalText: 'The Jaguars licensed their brand for a fan memorial selling spaces up to $5,904.',
            sourceName: 'Front Office Sports',
            sourceUrl: 'https://frontofficesports.com/article/jacksonville-jaguars-eternal-fan-memorial/',
            publishedDate: '2026-10-21'
          },
          {
            order: 12,
            tag: 'Sports Tech',
            section: 'sports',
            accentText: '9.39s',
            headline: 'Sportico Asks Whether Robot Athletes Could Become A Sports Business',
            emailSummary: 'A Sportico column argues robot athletes could become a real sports business, pointing to August\'s <strong>World Humanoid Robot Games</strong> in Beijing, where an <strong>X-Humanoid</strong> robot ran 100 meters in <strong>9.39 seconds</strong>, faster than Usain Bolt\'s 9.58 world record, before crashing into a wall. The authors cite a 2025 study of <strong>272</strong> tennis fans in China linking AI-enhanced viewing to stronger intentions to watch and recommend events. They conclude the opportunity lies less in building the machines than in turning them into heroes with fans, rivals and commercial appeal.',
            whyItMatters: 'If robots can build fan attachment, they could create new ticketing, sponsorship, merchandise and betting inventory without athlete labor costs.',
            signalText: 'An X-Humanoid robot ran 100 meters in 9.39 seconds at Beijing\'s Robot Games.',
            sourceName: 'Sportico',
            sourceUrl: 'https://www.sportico.com/business/tech/2026/robot-athletes-are-here-now-1234952476/',
            publishedDate: '2026-10-19'
          },
          {
            order: 13,
            tag: 'Emerging Leagues',
            section: 'sports',
            accentText: '$15M',
            headline: 'International Dance League Raises $15M After Sold-Out First Season',
            emailSummary: 'The <strong>International Dance League</strong> raised a <strong>$15 million</strong> Series A led by <strong>Elysian Park Ventures</strong>, with new investors <strong>Sony</strong>, Yamaha Music Innovation Fund and October Ventures, bringing its total raised to <strong>$22 million</strong>. Its six founding teams competed in New York, Vancouver, Sydney and Seoul before a finale in Los Angeles, under a media rights deal with <strong>ESPN2</strong> and with partners including Honda and e.l.f. Cosmetics. The league reported <strong>2 billion</strong> social views in its first season.',
            whyItMatters: 'Investors are treating dance as a new sports category, and a first season with an ESPN2 deal and major brand partners gave the league the proof points to raise.',
            signalText: 'The International Dance League raised a $15 million Series A led by Elysian Park Ventures.',
            sourceName: 'Axios',
            sourceUrl: 'https://www.axios.com/2026/10/21/idl-international-dance-league-series-a',
            publishedDate: '2026-10-21'
          },
          {
            order: 14,
            tag: 'Earnings',
            section: 'entertainment',
            accentText: '$12.9B',
            headline: 'Netflix, Peacock And Spotify Grow Profits In Q3 Earnings',
            emailSummary: '<strong>Netflix</strong> grew Q3 revenue 12% to <strong>$12.9 billion</strong> with a 34.6% operating margin, but cut its 2026 ad revenue forecast to about $2.7 billion from roughly $3 billion. <strong>Comcast</strong> said <strong>Peacock</strong> posted its second straight profitable quarter, with <strong>$261 million</strong> in adjusted EBITDA on $1.8 billion of revenue and 48 million paid subscribers, while Universal passed $5 billion at the global box office. <strong>Spotify</strong> reached <strong>788 million</strong> monthly users and 306 million subscribers, with revenue up 16% to €5.0 billion and operating income of €672 million.',
            whyItMatters: 'All three are now turning scale into profit, driven by pricing and subscriber growth, while advertising remains the slower lever, as Netflix\'s lowered ad forecast showed.',
            signalText: 'Netflix\'s Q3 revenue grew 12% to $12.9 billion.',
            sources: [
              { sourceName: 'Netflix', sourceUrl: 'https://s22.q4cdn.com/959853165/files/doc_financials/2026/q3/FINAL-Q3-26-Shareholder-Letter.pdf' },
              { sourceName: 'Comcast', sourceUrl: 'https://www.cmcsa.com/news-releases/news-release-details/comcast-reports-3rd-quarter-2026-results' },
              { sourceName: 'Spotify', sourceUrl: 'https://newsroom.spotify.com/2026-10-22/spotify-q3-2026-earnings/' }
            ],
            publishedDate: '2026-10-22'
          },
          {
            order: 15,
            tag: 'M&A',
            section: 'entertainment',
            accentText: '$1B',
            headline: 'Musk Invests $1B In Skydance As Bose Buys Skullcandy',
            emailSummary: '<strong>Elon Musk</strong> invested roughly <strong>$1 billion</strong> in <strong>Skydance</strong>, the company formed when Paramount closed its acquisition of Warner Bros. Discovery on October 6, as part of a wider equity raise, according to a person familiar with the matter cited by CNBC. Skydance expects <strong>$6 billion</strong> in cost savings over three years against nearly <strong>$80 billion</strong> of debt. Separately, <strong>Bose</strong> acquired headphone brand <strong>Skullcandy</strong> from a Mill Road Capital fund for undisclosed terms and will keep it as a separate brand based in Park City, Utah.',
            whyItMatters: 'Skydance is turning to outside equity to carry the debt from its Warner Bros. Discovery deal, while Bose is buying a brand it already powered with its own technology to reach new audiences.',
            signalText: 'Elon Musk invested roughly $1 billion in Skydance.',
            sources: [
              { sourceName: 'CNBC', sourceUrl: 'https://www.cnbc.com/2026/10/22/elon-musk-skydance-investment.html' },
              { sourceName: 'Bose', sourceUrl: 'https://www.bose.com/pressroom/bose-acquires-skullcandy-announcement' }
            ],
            publishedDate: '2026-10-22'
          },
          {
            order: 16,
            tag: 'Creator Economy',
            section: 'entertainment',
            accentText: '90%',
            headline: 'Spotify Launches Paid Podcast Memberships With 90% Creator Revenue Share',
            emailSummary: '<strong>Spotify</strong> launched paid podcast memberships in <strong>34 markets</strong>, letting creators offer tiers with bonus audio or video, fewer ads and early access. Creators keep <strong>90%</strong> of membership revenue, and fans pay on the web rather than through in-app purchases. Launch shows include <strong>Making Sense with Sam Harris</strong>, the Shawn Ryan Show and The Adam Friedland Show, while <strong>YMH Studios</strong> is bringing memberships to 12 shows.',
            whyItMatters: 'Spotify is adding direct fan payments to podcasting, giving creators a subscription income stream inside the platform rather than relying only on advertising.',
            signalText: 'Spotify launched paid podcast memberships in 34 markets, with creators keeping 90%.',
            sourceName: 'TechCrunch',
            sourceUrl: 'https://techcrunch.com/2026/10/20/spotify-launches-paid-podcast-memberships-with-perks-beyond-bonus-content/',
            publishedDate: '2026-10-20'
          },
          {
            order: 17,
            tag: 'Music IP',
            section: 'entertainment',
            accentText: '5.8% CAGR',
            headline: 'Goldman Sachs Sees Music Revenue Nearly Doubling By 2035',
            emailSummary: 'Goldman Sachs\' tenth-anniversary <strong>Music in the Air</strong> report forecasts global music industry revenue growing <strong>5.8%</strong> a year from 2025 to 2035, and 6.7% in 2026, its first upward revision since 2022. It expects recorded music revenue to rise from <strong>$31.7 billion</strong> to <strong>$56.1 billion</strong> by 2035, driven by streaming price increases, emerging markets and AI-related licensing, with live music growing at a mid-single-digit pace. Goldman named <strong>Spotify, Tencent Music, Google, Sony, Live Nation, HYBE</strong> and NetEase as best positioned.',
            whyItMatters: 'Goldman sees the industry shifting from consumption growth to monetization growth, with value accruing to whoever controls pricing, distribution and the consumer relationship.',
            signalText: 'Goldman Sachs forecasts 5.8% annual music industry revenue growth through 2035.',
            sourceName: 'Goldman Sachs Research',
            sourceUrl: 'https://hitsdd.co/gs-music-in-the-air-2026',
            publishedDate: '2026-10-15'
          },
          {
            order: 18,
            tag: 'Box Office',
            section: 'entertainment',
            accentText: '$15M',
            headline: 'Elizabeth Holmes Documentary Becomes Box Office Hit On 855 Screens',
            emailSummary: 'A24\'s <strong>You Can See Everything</strong>, Nathan Fielder and Lance Oppenheim\'s nearly three-hour Elizabeth Holmes documentary, made <strong>$15 million</strong> from only <strong>855 screens</strong> with more than 2,000 sellouts, the biggest opening for a film on under 1,000 screens since Borat in 2006. The film reportedly cost under <strong>$7 million</strong> to make, and over 70% of its audience was under 35. Paramount\'s <strong>Street Fighter</strong> led the weekend with $31 million domestically, as total ticket sales rose 45% year-over-year.',
            whyItMatters: 'A low-budget documentary drawing a young audience at near-blockbuster levels shows a filmmaker\'s built-in social following can now open a film almost on its own.',
            signalText: 'You Can See Everything grossed $15 million from 855 screens.',
            sourceName: 'AP News',
            sourceUrl: 'https://apnews.com/article/you-can-see-everything-box-office-da45be8bcac5ac0a9ee98efd1bbbef1d',
            publishedDate: '2026-10-19'
          },
          {
            order: 19,
            tag: 'Live Experiences',
            section: 'entertainment',
            headline: 'Justin Bieber\'s SKYLRK Opens Immersive Audio Pop-Up In Seoul',
            emailSummary: 'Justin Bieber\'s brand <strong>SKYLRK</strong> opened its first immersive audio experience at a pop-up in Seoul\'s <strong>Seongsu-dong</strong> neighborhood, running <strong>October 23–25</strong> with a listening space built around bespoke SKYLRK AUDIO speakers. The space also previews a collaboration with <strong>STIGA Table Tennis</strong> on custom ping pong tables and gear. It is SKYLRK\'s <strong>fourth</strong> physical activation, after Tokyo, Indio and New York.',
            whyItMatters: 'Bieber is building SKYLRK into a lifestyle brand through recurring physical activations, extending his IP into audio hardware and product collaborations.',
            signalText: 'SKYLRK opened an immersive audio pop-up in Seoul from October 23 to 25.',
            sourceName: 'Hypebeast',
            sourceUrl: 'https://hypebeast.com/2026/10/justin-bieber-immersive-audio-experience-skylrk-seoul-pop-up',
            publishedDate: '2026-10-23'
          }
        ]
      },

      // WEEK 3
      {
        slug: 'week-3-october-2026',
        issueNumber: '3',
        weekLabel: 'Week 3',
        dateRange: 'October 12–18, 2026',
        publishedDate: '2026-10-18',
        issueTitle: 'Week 3 — October 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Golf, college sports and tennis all rewrote their economics this week — LIV restructured around player equity, the SEC standardized athlete contracts and the ATP put $350 million on the table — while anything scarce kept repricing upward, from a $12 billion Las Vegas NBA bid to a $14 million Jordan jersey.',
        shareText: 'LIV\'s restructuring and Rahm\'s walk-away, a WNBA Finals ticket surge, NBA Las Vegas bids near $12B and a $14M Jordan jersey, F1 to Rwanda, record $65.8B sports media rights, Netflix and UMG cuts, Getty goes private — plus the Kings Cup México finals and AAA\'s Héroes Inmortales card — Week 3 October · Fillip.',
        coreSignal: 'This week split cleanly between assets that are scarce and businesses that are stretched. Anything in fixed supply kept repricing: a Las Vegas NBA slot near $12 billion, a $14 million Jordan jersey, WNBA Finals tickets up sixfold, global media rights at a record $65.8 billion. Anything carrying heavy fixed costs got restructured: LIV traded guarantees for player equity, Getty went private through bankruptcy, Netflix and UMG cut staff, and England\'s regulator found 94% of clubs losing money. Capital is not leaving sports and entertainment — it is concentrating on what cannot be replicated.',
        latamAngle: 'Mexico showed up this week as one of the first stops for U.S.-built sports properties going international. Banana Ball, which now fills MLB and NFL stadiums and reports a 5 million-person ticket waitlist, picked Monterrey and Tijuana, alongside Winnipeg and Toronto, as its first markets outside the United States. In Los Angeles, Mexico is one of six national teams invited to Grand Slam of Flag, the CAA- and SMAC-backed women\'s tournament carrying a record $500,000 prize pool in the run-up to flag football\'s Olympic debut. Neither is a capital deal, but both put Mexico among the very first markets these properties chose to build in beyond the U.S.',
        ecosystemNews: [
          {
            headline: 'Kings Cup México 2026 Finals Set For October 24',
            body: 'The Kings Cup México 2026 finals are set. Atlético Parceros and Chamos will meet for the men\'s title, while Peluche Caligari face Club América in the women\'s final. Both finals will be played on Saturday, October 24, and tickets are on sale now through Fanki — check the link below to secure your seats.',
            sources: [
              { sourceName: 'Get Tickets — Fanki', sourceUrl: 'https://fanki.co/mex/publications/kla-final-cmb-241026-general' }
            ]
          },
          {
            headline: 'AAA Unveils Full Héroes Inmortales Card For October 24',
            body: 'Lucha Libre AAA revealed the full lineup for Héroes Inmortales on Saturday, October 24. El Grande Americano defends the AAA Mega Championship against Dominik Mysterio, Rey Fénix puts the Cruiserweight title on the line against Mini Vikingo, La Catalina defends the Reina de Reinas title against Flammer and La Hiedra, and Marisela Peña will be inducted into the AAA Hall of Fame.',
            sources: [
              { sourceName: 'Fightful', sourceUrl: 'https://www.fightful.com/wrestling/full-lineup-announced-for-aaa-heroes-inmortales/' },
              { sourceName: 'Get Tickets — Boletomovil', sourceUrl: 'https://boletomovil.com/evento/lucha-libre-aaa-heroes-inmortales-2026-10-24' }
            ]
          }
        ],
        stories: [
          {
            order: 1,
            tag: 'Restructuring',
            section: 'sports',
            accentText: '52.5%',
            headline: 'LIV Golf Restructuring Advances As Rahm Forfeits Remaining Payments',
            emailSummary: 'A New Jersey bankruptcy judge approved LIV Golf\'s restructuring support agreement with <strong>BC Partners</strong>, which includes <strong>$300 million</strong> in financing and would give players <strong>52.5%</strong> of the equity, investors 45% and management 2.5%. LIV expects to choose between winding down and launching "LIV 2.0" by the end of October, with an <strong>October 25</strong> deadline for players to commit. A day later, <strong>Jon Rahm</strong>\'s separation agreement showed he will leave with no further money, releasing LIV from all claims, including <strong>$7.47 million</strong> in unpaid dues, and forfeiting his 25% stake in Legion XIII.',
            whyItMatters: 'LIV\'s survival now depends on players trading guaranteed contracts for equity, and its most prominent signing chose a complete economic walk-away over that deal.',
            signalText: 'A bankruptcy judge approved LIV Golf\'s $300 million restructuring agreement with BC Partners.',
            sources: [
              { sourceName: 'Golf.com', sourceUrl: 'https://golf.com/news/liv-golf-bankruptcy-hearing-timeline-concerns/' },
              { sourceName: 'Front Office Sports', sourceUrl: 'https://frontofficesports.com/article/jon-rahms-liv-settlement-forfeits-all-remaining-payments/' }
            ],
            publishedDate: '2026-10-15'
          },
          {
            order: 2,
            tag: 'Live Events',
            section: 'sports',
            accentText: '$214',
            headline: 'WNBA Finals Move To Bigger Arena As Ticket Prices Surge',
            emailSummary: 'The <strong>Atlanta Dream</strong> moved Games 3 and 4 of the WNBA Finals against the <strong>Golden State Valkyries</strong> from the 3,500-seat Gateway Center to <strong>State Farm Arena</strong>, which seats more than 17,000, after Valkyries owner Joe Lacob pressed the league to make the change. Get-in prices for Game 1 at Chase Center reached <strong>$214</strong>, compared with $34 for last year\'s Game 1. A potential Game 7 is listing at <strong>$416</strong>, and TicketData says the series could become the most expensive Finals ever.',
            whyItMatters: 'Moving a Finals into a building nearly five times larger and still seeing get-in prices rise more than sixfold year-over-year shows WNBA demand has outgrown the venues some franchises play in.',
            signalText: 'Get-in prices for WNBA Finals Game 1 reached $214, up from $34 last year.',
            sources: [
              { sourceName: 'ESPN', sourceUrl: 'https://www.espn.com/wnba/story/_/id/50174735/wnba-finals-games-3-4-held-atlanta-state-farm-arena' },
              { sourceName: 'Front Office Sports', sourceUrl: 'https://frontofficesports.com/article/wnba-finals-ticket-prices-soar-above-last-years-levels/' }
            ],
            publishedDate: '2026-10-15'
          },
          {
            order: 3,
            tag: 'Expansion',
            section: 'sports',
            accentText: '$12B',
            headline: 'NBA Las Vegas Bids Near $12B As Jordan Jersey Hits $14M',
            emailSummary: 'Silver Lake co-CEO <strong>Egon Durban</strong> has joined the <strong>Walton-Laurie</strong> ownership group bidding for an NBA expansion team in <strong>Las Vegas</strong>, according to SBJ sources, with bids around <strong>$9 billion</strong> plus roughly $3 billion arena proposals bringing the total to about <strong>$12 billion</strong>. The Lasry-Apostolopoulos and Foley-Colangelo groups remain the other frontrunners, and a league decision is likely this month. Separately, Michael Jordan\'s game-worn jersey from Game 2 of the 1998 NBA Finals sold privately for <strong>$14 million</strong>, the highest price ever paid for basketball memorabilia.',
            whyItMatters: 'An expansion slot is being priced close to the Lakers\' $12.5 billion valuation while a third 1998 Finals Jordan jersey clears $10 million, showing NBA scarcity repricing from franchises all the way down to collectibles.',
            signalText: 'Las Vegas NBA expansion bids total about $12 billion including arena proposals.',
            sources: [
              { sourceName: 'Sports Business Journal', sourceUrl: 'https://www.sportsbusinessjournal.com/Articles/2026/10/14/sources-durban-part-of-walton-lauries-las-vegas-nba-expansion-bid/' },
              { sourceName: 'ESPN', sourceUrl: 'https://www.espn.com/nba/story/_/id/50165903/jordan-game-worn-1998-nba-finals-jersey-sells-14-million' }
            ],
            publishedDate: '2026-10-14'
          },
          {
            order: 4,
            tag: 'College Sports',
            section: 'sports',
            accentText: '$21.6M',
            headline: 'SEC Standardizes NIL Contracts As MGM Buys Into Players Era',
            emailSummary: 'SEC presidents voted to adopt uniform <strong>NIL and revenue-share contracts</strong>, effective immediately, making the SEC the second power conference after the Big Ten to standardize athlete deals. Schools can share up to <strong>$21.6 million</strong> directly with athletes this academic year, and players received nearly $1.8 billion in revenue-share payments in 2025-26. Separately, <strong>MGM Resorts</strong> made a minority equity investment in <strong>Players Era</strong>, the college event operator that has grown from a 12-game men\'s basketball event in 2024 into a 50-game, multi-sport property.',
            whyItMatters: 'Conferences are writing standard employment-style contracts while casino operators buy equity in the events, as college sports increasingly runs like a professional business on both the labor and inventory side.',
            signalText: 'The SEC adopted standardized NIL and revenue-share contracts for its athletes.',
            sources: [
              { sourceName: 'CBS Sports', sourceUrl: 'https://www.cbssports.com/college-football/news/sec-standardized-nil-contracts-self-governance/' },
              { sourceName: 'MGM Resorts', sourceUrl: 'https://newsroom.mgmresorts.com/press-releases?item=123019' }
            ],
            publishedDate: '2026-10-13'
          },
          {
            order: 5,
            tag: 'Hosting Rights',
            section: 'sports',
            accentText: '10 Years',
            headline: 'Formula 1 Signs 10-Year Deal To Race In Rwanda',
            emailSummary: 'Formula 1 signed a <strong>10-year</strong> agreement to host the Formula 1 African Grand Prix, presented by Visit Rwanda, at a new purpose-built circuit in <strong>Bugesera</strong>, about 40 km south of Kigali. The race is expected to join the calendar in the early 2030s once the FIA Grade 1 track is complete. F1 last raced in Africa at Kyalami in <strong>1993</strong>, and the sport counts more than 100 million fans on the continent.',
            whyItMatters: 'A decade-long commitment made before the circuit even exists shows F1 is willing to lock in new markets years in advance to reach Africa\'s young fanbase, where almost 60% of fans in key Sub-Saharan markets are under 35.',
            signalText: 'Formula 1 signed a 10-year agreement to race in Rwanda.',
            sourceName: 'Formula 1',
            sourceUrl: 'https://www.formula1.com/en/latest/article/formula-1-returns-to-africa-with-10-year-agreement-to-race-in-rwanda.13xs9VMK7cGFiBd2IplyES',
            publishedDate: '2026-10-13'
          },
          {
            order: 6,
            tag: 'Ownership',
            section: 'sports',
            headline: '1936 Takes Minority Stake In Trackhouse\'s MotoGP Team',
            emailSummary: 'Sports and entertainment investment platform <strong>1936</strong> made a significant minority investment in the <strong>Superfile Trackhouse MotoGP</strong> team, joining founder and CEO <strong>Justin Marks</strong> and <strong>Avenue Sports Fund</strong> as shareholders. No financial terms were given. The shareholder group plans to invest in the team\'s competition, brand, storytelling and commercial growth.',
            whyItMatters: 'Institutional sports investors buying MotoGP team equity, not just sponsorship, signals they see the series\' teams as franchise assets with room to appreciate in what 1936 calls the "early innings" of its commercial opportunity.',
            signalText: '1936 made a minority investment in the Trackhouse MotoGP team.',
            sourceName: 'GPOne',
            sourceUrl: 'https://www.gpone.com/en/2026/10/14/motogp/trackhouse-racing-welcomes-a-new-minority-shareholder-1936.html',
            publishedDate: '2026-10-14'
          },
          {
            order: 7,
            tag: 'Governance',
            section: 'sports',
            accentText: '94%',
            headline: 'English Football Regulator Finds Most Clubs Near Financial Disaster',
            emailSummary: 'The <strong>Independent Football Regulator</strong>\'s landmark State of the Game report found <strong>94%</strong> of clubs in the top five English leagues lost money in 2025-26, and more than 60% of EFL and National League clubs are technically insolvent. Some <strong>66%</strong> of clubs could not survive more than 90 days without new owner funding. Transfer financing has grown more than 14-fold since 2020-21, with about <strong>£1.2 billion</strong> of future transfer income already monetised.',
            whyItMatters: 'The regulator has the power to impose a funding settlement between the Premier League and EFL if the leagues can\'t agree, and this report builds the case for using it.',
            signalText: 'England\'s football regulator found 94% of clubs in the top five leagues lost money.',
            sourceName: 'BBC Sport',
            sourceUrl: 'https://www.bbc.com/sport/football/articles/c6vgx70pzq1jo',
            publishedDate: '2026-10-13'
          },
          {
            order: 8,
            tag: 'Media Rights',
            section: 'sports',
            accentText: '$65.8B',
            headline: 'Global Sports Media Rights Hit Record $65.8B In 2026',
            emailSummary: 'Global sports media rights reached a record <strong>$65.82 billion</strong> in 2026, up 15% from 2025, according to SportBusiness\'s Global Media Report, with the FIFA World Cup and Winter Olympics credited for the jump. The United States accounts for <strong>53.9%</strong> of global value, up from 46% in 2022, while the NFL and NBA together make up roughly 30%. SportBusiness forecasts a decline of about $3.6 billion to <strong>$62.2 billion</strong> in 2027.',
            whyItMatters: 'With more than half of global value concentrated in the U.S. and a 2027 dip already forecast, the record shows how much of the market\'s headline growth rests on a few leagues and on the event calendar.',
            signalText: 'Global sports media rights reached a record $65.82 billion in 2026.',
            sourceName: 'The Sports Encounter',
            sourceUrl: 'https://thesportsencounter.com/2026/10/14/global-sports-media-rights-2026-record-65-billion-2027-forecast/',
            publishedDate: '2026-10-14'
          },
          {
            order: 9,
            tag: 'Media Rights',
            section: 'sports',
            accentText: '200K',
            headline: 'LPGA Media Rights Hinge On PGA Tour And NFL Talks',
            emailSummary: 'The LPGA\'s media deals with <strong>Golf Channel, NBC and CBS</strong> are tied to the PGA Tour\'s <strong>$700 million</strong> annual contracts, which run through 2030 but could go to market early, while the NFL is expected to begin opting out of its deals after 2029. LPGA broadcasts averaged <strong>200,000</strong> viewers through September, up from 150,000 in 2025. Commissioner <strong>Craig Kessler</strong> called the tour "one of the most undervalued, discounted growth stocks in the sports market today."',
            whyItMatters: 'The LPGA\'s next payday depends less on its own growing audience than on when the PGA Tour and NFL renegotiate, leaving its rights value tied to other leagues\' calendars.',
            signalText: 'LPGA broadcasts averaged 200,000 viewers through September 2026, up from 150,000.',
            sourceName: 'Front Office Sports',
            sourceUrl: 'https://frontofficesports.com/article/lpgas-media-rights-deals-depend-on-pga-nfl-negotiations/',
            publishedDate: '2026-10-14'
          },
          {
            order: 10,
            tag: 'M&A',
            section: 'sports',
            headline: 'Irish Experience Group FUEL Acquires Sports Agency 53Six',
            emailSummary: 'Dublin-based experience and entertainment group <strong>FUEL</strong> acquired <strong>53Six</strong>, a Dublin- and London-based sports marketing agency whose clients include <strong>Arsenal, Juventus, UEFA</strong> and the Jacksonville Jaguars. Financial terms were not disclosed. 53Six will keep its brand and its co-founders, CEO Tom Fox and COO Marcus McDonnell, inside FUEL, which has delivered more than <strong>650</strong> experiences across 55 cities.',
            whyItMatters: 'An experiential agency buying a sports marketing specialist reflects brands increasingly wanting live events and sports fandom sold as one package rather than through separate agencies.',
            signalText: 'FUEL acquired sports marketing agency 53Six for undisclosed terms.',
            sourceName: 'SportsPro',
            sourceUrl: 'https://www.sportspro.com/announcements/spotlight-agency/fuel-expands-global-footprint-with-acquisition-of-sports-marking-agency-53six/',
            publishedDate: '2026-10-12'
          },
          {
            order: 11,
            tag: 'Live Events',
            section: 'sports',
            accentText: '79 Stadiums',
            headline: 'Banana Ball Goes International With Games In Mexico, Canada',
            emailSummary: 'Banana Ball will take its teams abroad for the first time, with games in <strong>Monterrey</strong> and <strong>Tijuana</strong> in Mexico and in Winnipeg and Toronto in Canada. Its 2027 schedule spans <strong>79 stadiums</strong> in 74 cities, including 23 MLB and 10 NFL-level venues, plus a documentary made with Disney and a new two-field "Banana Ball 360" format at Notre Dame Stadium. Founder <strong>Jesse Cole</strong> said the ticket waitlist has reached <strong>5 million</strong>.',
            whyItMatters: 'With a 5 million-person waitlist and a schedule built around MLB and NFL stadiums, Banana Ball is scaling as a touring entertainment property, and Mexico and Canada are its first tests outside the U.S.',
            signalText: 'Banana Ball will play games in Monterrey, Tijuana, Winnipeg and Toronto.',
            sourceName: 'ESPN',
            sourceUrl: 'https://www.espn.com/mlb/story/_/id/50191780/banana-ball-international-mexico-canada',
            publishedDate: '2026-10-15'
          },
          {
            order: 12,
            tag: 'Player Economics',
            section: 'sports',
            accentText: '$350M',
            headline: 'ATP Targets $350M Player Pay As Six Kings Slam Postponed',
            emailSummary: 'ATP chairman <strong>Andrea Gaudenzi</strong> outlined plans to lift total player compensation to a projected <strong>$350 million</strong> from 2028, raising the bonus pool from $21.5 million to <strong>$50 million</strong> and adding $30 million a year for pensions covering 300 players, with a final package targeted for the tour\'s year-end meetings in Turin. Separately, the <strong>Six Kings Slam</strong> exhibition in Riyadh, featuring Carlos Alcaraz, Novak Djokovic and Alexander Zverev, was postponed to <strong>December 27–30</strong> after Houthi attacks on the Saudi capital.',
            whyItMatters: 'The ATP is moving to pay more players more money as Saudi Arabia becomes a bigger part of the tennis calendar, from a new Masters 1000 event to Riyadh Season exhibitions, and this week showed that exposure carries geopolitical risk.',
            signalText: 'The ATP proposed raising total player compensation to a projected $350 million from 2028.',
            sources: [
              { sourceName: 'Reuters', sourceUrl: 'https://www.reuters.com/sports/tennis/atp-eyes-350-million-player-compensation-welfare-boost-by-2028-2026-10-15/' },
              { sourceName: 'BBC Sport', sourceUrl: 'https://www.bbc.com/sport/tennis/articles/c59vzgnj9p2wo' }
            ],
            publishedDate: '2026-10-15'
          },
          {
            order: 13,
            tag: 'Women\'s Sports',
            section: 'sports',
            accentText: '$500K',
            headline: 'CAA-Backed Grand Slam Of Flag Debuts Super Bowl Week',
            emailSummary: 'A consortium led by <strong>SMAC Entertainment</strong>, <strong>CAA</strong> and <strong>EverWonder Studio</strong> will launch <strong>Grand Slam of Flag</strong>, a women\'s international flag football tournament in Los Angeles in the week before the 2027 Super Bowl. Six national teams, USA, Canada, Mexico, Great Britain, Spain and China, are invited to compete for a <strong>$500,000</strong> prize pool, the largest ever in women\'s flag football. Commissioner Sam Rapoport and co-founder Michael Strahan plan further events ahead of the sport\'s Olympic debut.',
            whyItMatters: 'A talent agency and event operators are building a commercial property around women\'s flag football before its Olympic debut in Los Angeles, betting the sport\'s value rises once it reaches the Games.',
            signalText: 'Grand Slam of Flag offers a $500,000 prize pool, the largest in women\'s flag football.',
            sourceName: 'IFAF',
            sourceUrl: 'https://www.americanfootball.sport/2026/10/13/new-la-stage-for-womens-flag-football-stars/',
            publishedDate: '2026-10-13'
          },
          {
            order: 14,
            tag: 'Restructuring',
            section: 'entertainment',
            accentText: '~1,000 Jobs',
            headline: 'Netflix And Universal Music Cut Jobs In Restructuring Push',
            emailSummary: '<strong>Netflix</strong> will lay off roughly <strong>1,000</strong> employees, about 6% of its workforce, mainly in product, tech, legal and HR, according to a memo from co-CEOs Ted Sarandos and Greg Peters obtained by CNBC, ahead of its October 20 earnings. The same week, <strong>Universal Music Group</strong> began layoffs tied to its <strong>$270 million</strong> cost-savings plan, with Def Jam CEO <strong>Tunji Balogun</strong> and Republic Records chairman Jim Roppo among the senior executives departing.',
            whyItMatters: 'Two category leaders cutting staff while insisting their businesses are strong shows entertainment\'s biggest players prioritizing margin discipline over headcount growth.',
            signalText: 'Netflix will lay off roughly 1,000 employees, about 6% of its workforce.',
            sources: [
              { sourceName: 'CNBC', sourceUrl: 'https://www.cnbc.com/2026/10/14/netflix-layoffs.html' },
              { sourceName: 'The Hollywood Reporter', sourceUrl: 'https://www.hollywoodreporter.com/music/music-industry-news/umg-restructuring-def-jam-republic-execs-leave-1236729933/' }
            ],
            publishedDate: '2026-10-14'
          },
          {
            order: 15,
            tag: 'Restructuring',
            section: 'entertainment',
            accentText: '$533M',
            headline: 'Getty Images To File For Bankruptcy And Go Private',
            emailSummary: '<strong>Getty Images</strong> plans a prepackaged Chapter 11 filing and will go private, with affiliates of <strong>Koch Equity Development</strong> pledging up to <strong>$533 million</strong> of new equity alongside the Getty family. The restructuring follows the collapse of its <strong>$3.7 billion</strong> merger with Shutterstock in June, a deal Getty spent more than $100 million pursuing. The company says operations will not be affected, there will be no layoffs, and it expects to emerge by year-end.',
            whyItMatters: 'With its iStock business facing "declining agency demand and disruption" as AI image tools spread, Getty is going private to lean on what AI can\'t generate: real photography of real events, a unit it projects will reach $400 million by 2029.',
            signalText: 'Getty Images will file for Chapter 11 bankruptcy and go private.',
            sourceName: 'The Hollywood Reporter',
            sourceUrl: 'https://www.hollywoodreporter.com/business/business-news/getty-images-to-file-for-bankruptcy-go-private-1236727902/',
            publishedDate: '2026-10-12'
          },
          {
            order: 16,
            tag: 'Content Partnership',
            section: 'entertainment',
            accentText: '580M Views',
            headline: 'TikTok Partners With MADE BY US STUDIOS On Micro-Series',
            emailSummary: 'TikTok and <strong>MADE BY US STUDIOS</strong>, the creator-focused studio of management company MADE BY ALL, will co-produce a slate of creator-led vertical micro-series for <strong>TikTok and PineDrama</strong>. The first two titles, unveiled at MIPCOM Cannes, are <strong>Player</strong>, starring creator Hannah Stocking (29.7 million TikTok followers), and <strong>The Knock</strong>, executive produced by Spooky Pictures with Moby\'s Little Walnut Productions. The deal follows Screen Time, made with Issa Rae\'s HOORAE, which has drawn nearly <strong>580 million</strong> views since April.',
            whyItMatters: 'After Screen Time became its top-performing show ever, TikTok is turning micro-series into a repeatable slate, using creators\' built-in audiences as the distribution engine for scripted content.',
            signalText: 'TikTok will co-produce creator-led micro-series with MADE BY US STUDIOS.',
            sourceName: 'TikTok Newsroom',
            sourceUrl: 'https://newsroom.tiktok.com/tiktok-and-made-by-us-studios-enter-partnership-to-co-produce-creator-led-micro-series?lang=en',
            publishedDate: '2026-10-14'
          },
          {
            order: 17,
            tag: 'Live Events',
            section: 'entertainment',
            accentText: '3 Years',
            headline: 'X Games Names Fever Official Ticketing Platform In Multi-Year Deal',
            emailSummary: '<strong>X Games</strong> named <strong>Fever</strong> its Official Ticketing Platform under a <strong>three-year</strong> partnership starting in 2026, covering online and onsite sales for applicable events in the U.S. and select international markets. The deal also brings in Fever\'s <strong>Secret Media Network</strong> to reach audiences beyond core action sports. Initial events include the X Games Draft, <strong>Aspen</strong> in January 2027 and <strong>Calgary</strong> in February 2027, as X Games expands the MoonPay X Games League into a global multi-event property.',
            whyItMatters: 'Pairing ticketing with Fever\'s own media network gives X Games a partner that both sells tickets and finds the buyers, as it turns a single-event brand into a multi-city league.',
            signalText: 'X Games named Fever its official ticketing platform in a three-year partnership.',
            sourceName: 'X Games',
            sourceUrl: 'https://www.xgames.com/news/x-games-names-fever-as-official-ticketing-platform-in-multi-year-partnership/',
            publishedDate: '2026-10-12'
          },
          {
            order: 18,
            tag: 'Sports IP',
            section: 'entertainment',
            headline: 'Michael Jackson And Muhammad Ali Stories Head To Streaming',
            emailSummary: '<strong>Spectacle: Michael Jackson at the Super Bowl</strong>, a documentary on Jackson\'s 1993 halftime show featuring never-before-seen footage, will debut on <strong>Hulu and ESPN</strong> in February 2027, produced by <strong>Skydance Sports</strong>, Optimum Productions and NFL Films. Separately, <strong>Prime Video</strong> released the trailer for <strong>The Greatest</strong>, the first TV series about Muhammad Ali authorized by his family, produced by Michael B. Jordan and premiering <strong>November 4</strong> with eight episodes.',
            whyItMatters: 'Official access is becoming the selling point for icon-driven sports content: the Ali series is the first his family has authorized, and the Jackson film is built on never-before-seen footage from his own team.',
            signalText: 'Hulu and ESPN will premiere a Michael Jackson Super Bowl documentary in February 2027.',
            sources: [
              { sourceName: 'Variety', sourceUrl: 'https://variety.com/2026/tv/news/michael-jackson-super-bowl-documentary-hulu-espn-1236910198/' },
              { sourceName: 'Hobby Consolas', sourceUrl: 'https://www.hobbyconsolas.com/hobbycine/prime-video-lanza-trailer-mas-grande-serie-biografica-muhammad-ali-con-jaalen-best_7048842_0.html' }
            ],
            publishedDate: '2026-10-14'
          }
        ]
      },

      // WEEK 2
      {
        slug: 'week-2-october-2026',
        issueNumber: '2',
        weekLabel: 'Week 2',
        dateRange: 'October 5–11, 2026',
        publishedDate: '2026-10-11',
        issueTitle: 'Week 2 — October 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'LIV Golf took a $300 million lifeline the same week Jon Rahm walked away, the WNBA and its Valkyries both broke financial records, and Hollywood kept doubling down on its biggest bets — RedBird added $4 billion to Paramount-Skydance and Prime Video locked up the Emmys for six years.',
        shareText: 'LIV Golf\'s $300M lifeline and Jon Rahm\'s exit, WNBA/Valkyries records, NBA valuations and its Europe push, RedBird\'s extra $4B in Paramount-Skydance, and Prime Video\'s exclusive Emmys deal — plus Hello Kitty\'s CDMX Fun Run and AAA\'s Héroes Inmortales — Week 2 October · Fillip.',
        coreSignal: 'This week\'s throughline is capital arriving right behind proof of demand. The WNBA and the Valkyries didn\'t get record attendance and revenue by accident — they followed years of rising interest, the same pattern behind Crystal Palace\'s doubled valuation and the NBA\'s continued Europe push. LIV Golf\'s $300 million lifeline shows even a bankrupt league can draw fresh credit once it restructures around player ownership, though Jon Rahm\'s exit proves money alone doesn\'t buy back trust. And in media, RedBird\'s extra $4 billion and Prime Video\'s six-year Emmys lock-in both bet that scale now beats flexibility.',
        ecosystemNews: [
          {
            headline: 'Hello Kitty & Friends Fun Run CDMX Races This Week',
            body: 'The 2026 Hello Kitty & Friends Fun Run takes place in Mexico City this week, Tycoon\'s Sanrio-branded 3K, 5K, and 10K race. If you haven\'t enrolled yet, check the link below for last-minute details — and look out for recap coverage once runners cross the finish line.',
            sources: [
              { sourceName: 'Fhinix', sourceUrl: 'https://fhinix.com/hello-kitty-and-friends-fun-run-cdmx-2026.html' }
            ]
          },
          {
            headline: 'AAA\'s Héroes Inmortales Returns To CDMX On October 24',
            body: 'Lucha Libre AAA announced its next Premium Live Event, Héroes Inmortales, will take place in Mexico City on October 24. Tickets are on sale now, continuing AAA\'s packed fall schedule after last month\'s Triplemanía 34 and its recent TV taping in León, Guanajuato.',
            sources: [
              { sourceName: 'Get Tickets — Boletomovil', sourceUrl: 'https://boletomovil.com/evento/lucha-libre-aaa-heroes-inmortales-2026-10-24' }
            ]
          }
        ],
        stories: [
          {
            order: 1,
            tag: 'Finance',
            section: 'sports',
            accentText: '$300M',
            headline: 'LIV Golf Gets $300M Lifeline As Jon Rahm Exits',
            emailSummary: '<strong>BC Partners Credit</strong> committed up to <strong>$300 million</strong> in financing to help LIV Golf emerge from Chapter 11 bankruptcy under a new player-owned, team-focused structure ahead of the 2027 season. Days later, <strong>Jon Rahm</strong> — owed roughly $150 million on his original contract — rejected the proposed "LIV 2.0" terms and is finalizing his exit from the league by October 15. LIV\'s bankruptcy filing had already listed Rahm, Bryson DeChambeau, Dustin Johnson and Cameron Smith as creditors owed millions.',
            whyItMatters: 'A financial lifeline arriving the same week a marquee founding player walks away shows LIV\'s restructuring can buy the league solvency, but not necessarily the talent it built its brand around.',
            signalText: 'BC Partners Credit committed up to $300 million to LIV Golf\'s restructuring.',
            sources: [
              { sourceName: 'Reuters', sourceUrl: 'https://www.reuters.com/sports/golf/liv-golf-bags-bc-partners-credit-funding-support-restructuring-2026-10-05/' },
              { sourceName: 'Sky Sports', sourceUrl: 'https://www.skysports.com/golf/news/13596245/jon-rahm-set-to-end-liv-golf-involvement-over-unacceptable-terms-for-proposed-relaunch' }
            ],
            publishedDate: '2026-10-08'
          },
          {
            order: 2,
            tag: 'Attendance',
            section: 'sports',
            accentText: '3.79M',
            headline: 'WNBA Attendance Hits Record As Valkyries Cross $100M',
            emailSummary: 'The WNBA drew a league-record <strong>3.79 million</strong> fans in 2026, up 20% year-over-year, partly fueled by 25 games relocated to larger arenas that averaged a 40% attendance lift. The <strong>Golden State Valkyries</strong>, in just their second season, became the first WNBA team — and first women\'s pro sports team anywhere — to exceed <strong>$100 million</strong> in annual revenue, a figure CNBC\'s $1 billion franchise valuation already reflected. The Valkyries sold out all 22 home games and currently lead their semifinal series against the Las Vegas Aces.',
            whyItMatters: 'A $100 million-revenue franchise in just its second year of existence, inside a league posting record attendance, is hard evidence the WNBA\'s growth is translating directly into franchise economics, not just ratings.',
            signalText: 'The Golden State Valkyries became the first WNBA team to exceed $100 million in revenue.',
            sources: [
              { sourceName: 'Sports Business Journal', sourceUrl: 'https://www.sportsbusinessjournal.com/Articles/2026/10/06/wnba-hits-record-attendance-mark-for-2026-season/' },
              { sourceName: 'Reuters', sourceUrl: 'https://www.reuters.com/sports/valkyries-first-wnba-franchise-hit-100m-annual-revenue--flm-2026-10-08/' }
            ],
            publishedDate: '2026-10-08'
          },
          {
            order: 3,
            tag: 'Valuation',
            section: 'sports',
            accentText: '$14.5B',
            headline: 'NBA Valuations Climb As League Commits To Europe',
            emailSummary: 'Sportico\'s 2026 NBA valuations put the <strong>Golden State Warriors</strong> on top at <strong>$14.5 billion</strong>, with the champion <strong>New York Knicks</strong> jumping 30% to pass the Lakers for second place; only three franchises now exceed $12 billion. Separately, the NBA and <strong>FIBA</strong> confirmed their push to launch an independent European league will continue after EuroLeague team owners rejected a merger proposal at a Lake Como meeting. The NBA is targeting a 16-team European league as soon as 2027.',
            whyItMatters: 'The league is pursuing continental expansion in Europe at the same moment its existing franchises keep repricing upward at home — growth and valuation are compounding on top of each other, not trading off.',
            signalText: 'The Golden State Warriors topped Sportico\'s 2026 NBA valuations at $14.5 billion.',
            sources: [
              { sourceName: 'ESPN', sourceUrl: 'https://www.espn.com/nba/story/_/id/50131848/nba-fiba-say-europe-push-continue-euroleague' },
              { sourceName: 'Bleacher Report', sourceUrl: 'https://bleacherreport.com/articles/25508555-warriors-knicks-lakers-top-sporticos-2026-list-nbas-most-valuable-teams' }
            ],
            publishedDate: '2026-10-09'
          },
          {
            order: 4,
            tag: 'Ownership',
            section: 'sports',
            accentText: '£900M',
            headline: 'Crystal Palace Hires Raine Group To Seek Investment',
            emailSummary: 'Crystal Palace hired <strong>Raine Group</strong> to find outside investment — not a full sale — valuing the club at roughly <strong>£900 million</strong> ($1.19 billion), more than double the £190 million implied when Woody Johnson bought a 43% stake from John Textor in 2025. The club needs fresh capital for a planned expansion of <strong>Selhurst Park</strong>. Chair <strong>Steve Parish</strong> is working with Raine, the same advisory firm that has handled recent deals for Liverpool and other top-flight clubs.',
            whyItMatters: 'A valuation more than doubling in under a year, for a club not even seeking full control, shows how aggressively Premier League club prices are repricing even outside the biggest-name franchises.',
            signalText: 'Crystal Palace is seeking outside investment at a roughly £900 million valuation.',
            sourceName: 'SportCal',
            sourceUrl: 'https://www.sportcal.com/news/crystal-palace-seeking-outside-investment-once-again-turn-to-raine-group/',
            publishedDate: '2026-10-06'
          },
          {
            order: 5,
            tag: 'Media Rights',
            section: 'sports',
            headline: 'Netflix Hires IMG To Produce 2027 Women\'s World Cup',
            emailSummary: 'Netflix hired <strong>IMG</strong> as production partner for its coverage of the <strong>2027 FIFA Women\'s World Cup</strong> in Brazil, marking the streamer\'s first live soccer broadcast in North America. Netflix holds exclusive U.S. and Canadian rights for both the 2027 and 2031 tournaments, covering all 64 matches plus more than 100 hours of studio programming. The tournament runs <strong>June 24 to July 25, 2027</strong>.',
            whyItMatters: 'Netflix building out full production infrastructure, not just licensing a broadcast feed, signals it intends live soccer to become a recurring, owned part of its programming rather than a one-off experiment.',
            signalText: 'Netflix hired IMG to produce its coverage of the 2027 Women\'s World Cup.',
            sourceName: 'SportCal',
            sourceUrl: 'https://www.sportcal.com/news/netflix-hires-img-as-production-partner-for-2027-womens-world-cup/',
            publishedDate: '2026-10-06'
          },
          {
            order: 6,
            tag: 'Private Equity',
            section: 'sports',
            accentText: '$24M',
            headline: 'Golf Media Company Pro Shop Raises $24M Series B',
            emailSummary: 'Golf media company <strong>Pro Shop</strong>, founded by Joe Purzycki and Chad Mumm in 2023, raised a <strong>$24 million</strong> Series B led by Atlanta Falcons owner <strong>Arthur Blank</strong>\'s family office, with Causeway Partners, Ares Capital, PGA of America and Powerhouse Capital also participating. The company — which produced Netflix\'s <strong>Happy Gilmore 2</strong> and <strong>Full Swing</strong>, and has <strong>The Skins Game</strong> on Prime Video — plans to expand its franchises into live, in-person events. Pro Shop previously raised $20 million in 2024 when it acquired the PGA Tour\'s digital brand Skratch.',
            whyItMatters: 'Co-founder Mumm\'s point that golf content was "impossible to get made" a decade ago, now drawing a sports-owner-led Series B, shows how far golf has moved from a niche broadcast product into a mainstream media bet.',
            signalText: 'Golf media company Pro Shop raised a $24 million Series B round.',
            sourceName: 'The Hollywood Reporter',
            sourceUrl: 'https://www.hollywoodreporter.com/business/business-news/golf-media-company-pro-shop-raises-series-b-1236720861/',
            publishedDate: '2026-10-05'
          },
          {
            order: 7,
            tag: 'Media Rights',
            section: 'sports',
            accentText: '+20%',
            headline: 'Premier League Viewership Jumps 20% Among Young Americans',
            emailSummary: 'Premier League viewership among 18-to-34-year-old Americans is up <strong>20%</strong> this season, according to Nielsen Sports data, with the U.S.-co-hosted 2026 World Cup credited as the catalyst. NBC and USA Network are drawing an average of <strong>500,000</strong> viewers per Premier League game, a 3% rise, while MLS interest among 16-to-34-year-olds jumped 23%. Tottenham\'s home loss to Newcastle on August 29 was the season\'s most-watched U.S. match, drawing just over <strong>1 million</strong> viewers.',
            whyItMatters: 'The World Cup\'s halo effect is showing up as durable viewership gains across both the Premier League and MLS, not just a short-term bump during the tournament itself.',
            signalText: 'Premier League viewership among young Americans rose 20% this season.',
            sourceName: 'Reuters',
            sourceUrl: 'https://www.reuters.com/sports/soccer/premier-league-viewership-up-20-among-young-americans-nielsen-sports-data-shows-2026-10-05/',
            publishedDate: '2026-10-05'
          },
          {
            order: 8,
            tag: 'Private Equity',
            section: 'sports',
            accentText: '$4M',
            headline: 'Agentiq Raises $4M For Fan-To-Athlete Investment Platform',
            emailSummary: '<strong>Agentiq Sports</strong>, led by CEO <strong>Zach Kurtz</strong>, raised a <strong>$4 million</strong> round led by defy.vc to launch a platform letting fans directly invest in professional athletes\' careers through SEC-qualified securities offerings. The platform launched with five athletes, including Diamondbacks closer Justin Martinez, and maintains a pipeline of more than <strong>200</strong> professional athletes across MLB, NFL and other leagues. Co-investors include a group led by the owner of two major European football clubs.',
            whyItMatters: 'Opening athlete investment to retail fans — not just private equity — could meaningfully widen the pool of capital athletes can draw on outside endorsement deals and team contracts.',
            signalText: 'Agentiq raised $4 million to launch a fan-to-athlete investment platform.',
            sourceName: 'PR Newswire',
            sourceUrl: 'https://www.prnewswire.com/news-releases/agentiq-raises-4-million-to-launch-fan-to-athlete-investment-platform-302898371.html',
            publishedDate: '2026-10-07'
          },
          {
            order: 9,
            tag: 'Media Rights',
            section: 'sports',
            accentText: '55 Markets',
            headline: 'Disney+ Will Simulcast Super Bowl LXI In 55 Markets',
            emailSummary: 'ESPN announced <strong>Super Bowl LXI</strong> will stream on <strong>Disney+</strong> in English and Spanish across <strong>55</strong> international markets, alongside its existing ABC and ESPN broadcasts. Two regular-season Monday Night Football games, including a Week 7 Cowboys-Eagles matchup, will also stream on Disney+. Disney holds NFL rights valued at <strong>$2.7 billion</strong> annually under a 10-year deal with opt-out rights after 2030.',
            whyItMatters: 'Disney CEO Josh D\'Amaro framed this as "a fan engagement and ecosystem play" rather than a ratings play — using the NFL\'s biggest game to pull international audiences directly into Disney+ subscriptions.',
            signalText: 'Disney+ will simulcast Super Bowl LXI across 55 international markets.',
            sourceName: 'SportsMediaWatch',
            sourceUrl: 'https://www.sportsmediawatch.com/2026/10/disney-plus-super-bowl-lxi-simulcast-espn-abc/',
            publishedDate: '2026-10-07'
          },
          {
            order: 10,
            tag: 'Private Equity',
            section: 'sports',
            accentText: '$15M',
            headline: 'Hyrox Founders Invest In Rival Fitness Startup Xenom',
            emailSummary: 'Hyrox co-founders <strong>Christian Toetzke</strong> and <strong>Moritz Fürste</strong> are investing in and joining the board of <strong>Xenom</strong>, a rival competitive-fitness event company that raised <strong>$15 million</strong> in seed funding from Jeffrey Katzenberg\'s Wndr. Xenom, founded by Keith Barlow and launched in Dallas this June, positions itself as a strength-focused alternative targeting CrossFitters and hardcore athletes. Hyrox itself was valued in the hundreds of millions when L Catterton acquired a majority stake last month.',
            whyItMatters: 'Hyrox\'s own founders backing a direct competitor suggests they see the hybrid-fitness-competition category as big enough for multiple winners, rather than a zero-sum fight for the same athletes.',
            signalText: 'Hyrox\'s founders are investing in rival fitness competition company Xenom.',
            sourceName: 'AthleTech News',
            sourceUrl: 'https://athletechnews.com/hyrox-founders-invest-in-xenom-fitness-competitions-strike-partnership/',
            publishedDate: '2026-10-07'
          },
          {
            order: 11,
            tag: 'M&A',
            section: 'sports',
            accentText: '$170M',
            headline: 'Sportradar Sells Atrium Sports Division For $170M',
            emailSummary: '<strong>Sportradar</strong> is selling its <strong>Atrium Sports</strong> division to Teamwork Innovations for <strong>$170 million</strong>, with the deal expected to close in Q4 2026. Sportradar acquired the unit, originally called Synergy Sports, in early 2021. CEO <strong>Carsten Koerl</strong> said the sale lets the company refocus on its core betting, gaming and media business while retaining key video-production and computer-vision technology.',
            whyItMatters: 'Divesting a data/video unit it built up over five years to sharpen focus on betting and media shows Sportradar treating sports-tech verticals as tradable assets, not permanent fixtures of the business.',
            signalText: 'Sportradar sold its Atrium Sports division to Teamwork Innovations for $170 million.',
            sourceName: 'SportCal',
            sourceUrl: 'https://www.sportcal.com/news/sportradar-sells-off-atrium-sports-for-170m/',
            publishedDate: '2026-10-09'
          },
          {
            order: 12,
            tag: 'League Expansion',
            section: 'sports',
            accentText: '20 Teams',
            headline: 'NWSL Opens Data Room For Teams 19 And 20',
            emailSummary: 'NWSL commissioner <strong>Jessica Berman</strong> said the league is opening its financial data room for two more expansion franchises, teams 19 and 20, with no fixed deadline for awarding them. The league\'s most recent expansion fees — paid by Atlanta and Columbus, joining in 2028 — were <strong>$165 million</strong> and <strong>$205 million</strong> respectively. Sixteen clubs compete in the current 2026 season, after Boston Legacy and Denver Summit joined as the 15th and 16th members.',
            whyItMatters: 'Expansion fees more than doubling in a few short cycles, with the league explicitly comparing itself to 30-plus-team U.S. leagues as its long-term blueprint, signals the NWSL now sees itself as a major league, not an emerging one.',
            signalText: 'The NWSL is opening its data room for two more expansion franchises.',
            sourceName: 'Reuters',
            sourceUrl: 'https://www.reuters.com/sports/soccer/nwsl-looking-expand-least-20-teams--flm-2026-10-08/',
            publishedDate: '2026-10-08'
          },
          {
            order: 13,
            tag: 'Private Equity',
            section: 'sports',
            accentText: '$300M+',
            headline: 'UK Padel Investment Boom Shows Early Signs Of Cracking',
            emailSummary: 'UK padel investment has topped <strong>$300 million</strong> in recent years, drawing backers from rapper Stormzy to Andy Murray, as courts grew from 69 to <strong>1,825</strong> in six years. But the first insolvencies have arrived: operator Social Sports Society entered administration, and Padel XO, founded by ex-rugby international Max Evans, went into liquidation this year. Sweden\'s own padel boom saw roughly 90 related companies go insolvent in 2023, and Chile closed more than 80 clubs in 2024 — precedents the UK market is now being compared against.',
            whyItMatters: 'Two other countries\' padel booms have already ended in waves of insolvencies, so the UK\'s first failed operators are an early test of whether its market can avoid the same oversupply cycle.',
            signalText: 'UK padel investment has topped $300 million as the first operators went insolvent.',
            sourceName: 'El Economista',
            sourceUrl: 'https://www.eleconomista.es/actualidad/noticias/14019973/10/26/reino-unido-experimenta-una-burbuja-del-padel-con-sintomas-de-estar-a-punto-de-estallar-una-frenetica-inversion-de-300-millones-que-empieza-a-mostrar-grietas.html',
            publishedDate: '2026-10-09'
          },
          {
            order: 14,
            tag: 'Ownership',
            section: 'sports',
            accentText: '£800M',
            headline: 'Everton\'s Friedkin Group Explores Sale After Two Years',
            emailSummary: '<strong>The Friedkin Group</strong> is exploring a sale of <strong>Everton</strong>, less than two years after buying the club from Farhad Moshiri for about £400 million. An asking price around <strong>£800 million</strong>, including roughly £380 million in long-term debt, would mark a strong return; investment bank <strong>Moelis & Company</strong> is handling the process. TFG is also preparing to launch an NHL franchise in Houston worth an estimated $3.5 billion, and owns Roma and Cannes among other multi-club holdings.',
            whyItMatters: 'A potential sale this quickly after stabilizing the club\'s finances and securing stadium funding suggests TFG is treating Everton as a turnaround trade rather than a long-term holding, with its NHL ambitions competing for capital.',
            signalText: 'The Friedkin Group is exploring a sale of Everton at around £800 million.',
            sourceName: 'The Guardian',
            sourceUrl: 'https://www.theguardian.com/football/2026/oct/09/everton-owner-friedkin-group-exploring-sale-club',
            publishedDate: '2026-10-09'
          },
          {
            order: 15,
            tag: 'M&A',
            section: 'entertainment',
            accentText: '$6B',
            headline: 'RedBird Adds $4B To Paramount Bet As Debt Questions Mount',
            emailSummary: '<strong>RedBird Capital</strong>, led by <strong>Gerry Cardinale</strong>, invested an additional <strong>$4 billion</strong> into the Paramount-Warner Bros. Discovery merger, bringing its total stake in the Ellison family\'s media holdings to <strong>$6 billion</strong>. The investment landed the same week <strong>Skydance</strong> co-CEOs David Ellison and Ynon Kreiz moved to reassure investors that the company\'s roughly <strong>$80 billion</strong> in debt is manageable, targeting lower leverage by 2029. RedBird and the Ellison family are now the sole holders of Paramount\'s Class A voting shares, giving them full control of the combined company.',
            whyItMatters: 'The same week its largest backer doubled down with another $4 billion, Skydance\'s own leadership had to publicly defend the debt load underpinning the deal — a split signal about how confident the market actually is.',
            signalText: 'RedBird Capital invested another $4 billion in the Paramount-Warner Bros. Discovery merger.',
            sources: [
              { sourceName: 'Yahoo Finance', sourceUrl: 'https://ca.finance.yahoo.com/news/skydance-co-ceos-insist-massive-001841913.html' },
              { sourceName: 'The Hollywood Reporter', sourceUrl: 'https://www.hollywoodreporter.com/business/business-news/redbird-invests-4-billion-paramount-warner-bros-takeover-1236723414/' }
            ],
            publishedDate: '2026-10-06'
          },
          {
            order: 16,
            tag: 'Media Rights',
            section: 'entertainment',
            accentText: '6 Years',
            headline: 'Prime Video Wins Exclusive Global Emmy Streaming Rights',
            emailSummary: 'The Television Academy signed a <strong>six-year</strong> deal making <strong>Prime Video</strong> the exclusive global streaming home of the Emmy Awards starting in 2027, ending its decades-long rotation among ABC, CBS, Fox and NBC. The ceremony will remain free to watch in more than <strong>240</strong> countries and territories without a Prime Video subscription, airing live each September. The deal also expands the Emmys brand into year-round programming beyond the single awards telecast.',
            whyItMatters: 'Amazon locking down a single, long-term home for the Emmys — rather than the networks rotating it annually — gives Prime Video a recurring marquee entertainment-industry event to build programming and marketing around every year.',
            signalText: 'Prime Video signed a six-year deal for exclusive global Emmy Awards streaming rights.',
            sourceName: 'Television Academy',
            sourceUrl: 'https://www.televisionacademy.com/features/news/awards-news/261006-emmy-prime-video-announcement-release',
            publishedDate: '2026-10-06'
          },
          {
            order: 17,
            tag: 'Media Rights',
            section: 'entertainment',
            accentText: '$250M',
            headline: 'Spotify Extends Joe Rogan Deal At Est. $250M',
            emailSummary: 'Spotify signed a multiyear extension with <strong>"The Joe Rogan Experience,"</strong> estimated at roughly <strong>$250 million</strong>, close to the value of previous renegotiations. Spotify keeps advertising distribution and platform licensing, while the show\'s content can now also appear on additional streaming platforms — a shift from full exclusivity. The podcast holds more than <strong>18 million</strong> followers on Spotify and continues to top global podcast rankings.',
            whyItMatters: 'Loosening exclusivity on its highest-profile show suggests Spotify now values keeping Rogan\'s content inside its ad and licensing business more than locking listeners onto its own app exclusively.',
            signalText: 'Spotify extended its Joe Rogan deal in a contract estimated at $250 million.',
            sourceName: 'Plataforma Media',
            sourceUrl: 'https://www.plataformamedia.com/en/2026/10/09/spotify-secures-multiyear-extension-joe-rogan-experience/',
            publishedDate: '2026-10-09'
          },
          {
            order: 18,
            tag: 'Memorabilia',
            section: 'entertainment',
            accentText: '$1M+',
            headline: 'Darth Vader\'s Empire Strikes Back Lightsaber Heads To Auction',
            emailSummary: 'A lightsaber prop used by Darth Vader in <strong>1980\'s The Empire Strikes Back</strong> and Return of the Jedi goes to auction November 12 through <strong>Heritage Auctions</strong>, with an estimate starting at <strong>$1 million</strong>. A previous Vader lightsaber from the same film sold for $3.6 million last year, and a Luke Skywalker lightsaber fetched $3.75 million in July. The same sale includes dozens of other lightsaber props, including ones from Obi-Wan Kenobi and Anakin Skywalker in Revenge of the Sith, estimated at just $10,000 each.',
            whyItMatters: 'The wide gap between prop estimates for the original trilogy versus the prequels shows collector demand is still anchored almost entirely to the first Star Wars films, not the franchise as a whole.',
            signalText: 'A Darth Vader lightsaber prop from The Empire Strikes Back is going to auction.',
            sourceName: 'The Hollywood Reporter',
            sourceUrl: 'https://www.hollywoodreporter.com/movies/movie-news/darth-vader-empire-strikes-back-lightsaber-auction-1236726269/',
            publishedDate: '2026-10-09'
          },
          {
            order: 19,
            tag: 'Brand Partnership',
            section: 'entertainment',
            accentText: '$50M+',
            headline: 'Ferrero Doubles Down On Super Bowl With Two Brands',
            emailSummary: '<strong>Ferrero</strong> will air ads for both <strong>Nutella</strong> and <strong>Kinder Bueno</strong> during Super Bowl LXI in 2027, part of a sports-marketing spend topping <strong>$50 million</strong>. Kinder Bueno\'s 2025 Super Bowl debut drove a <strong>140%</strong> year-over-year sales volume increase, while Nutella\'s own Amazon sales rose 20.2% following a recent marketing push. A 30-second Super Bowl spot currently runs $8-10 million or more.',
            whyItMatters: 'Running two brands in the same Super Bowl, after one already proved a 140% sales lift, shows Ferrero treating the game less as a single ad buy and more as a repeatable playbook across its portfolio.',
            signalText: 'Ferrero will advertise both Nutella and Kinder Bueno during Super Bowl LXI.',
            sourceName: 'Merca20',
            sourceUrl: 'https://www.merca20.com/ferrero-tendran-doble-presencia-en-la-super-bowl-2027-con-anuncios-de-nutella-y-kinder-bueno/',
            publishedDate: '2026-10-07'
          }
        ]
      },

      // WEEK 1
      {
        slug: 'week-1-october-2026',
        issueNumber: '1',
        weekLabel: 'Week 1',
        dateRange: 'September 28 – October 4, 2026',
        publishedDate: '2026-10-04',
        issueTitle: 'Week 1 — October 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'A week where financial pressure tested both ends of the industry — Fanatics and the NCAA won legal breathing room, Brazil and Nike absorbed real hits, and collectors kept paying record prices for anything bearing Michael Jordan\'s name.',
        shareText: 'Enrollment is open for the 2026 Hello Kitty & Friends Fun Run CDMX, NHL valuations climb, Fanatics beats three lawsuits, Brazil bans betting and rattles Flutter, Jordan memorabilia sets back-to-back records, the Protect College Sports Act clears the Senate, and Paramount-WBD closes as Paramount Skydance — Week 1 October · Fillip.',
        coreSignal: 'This week\'s throughline is incumbents using their size to absorb shocks that would sink smaller players. Fanatics and the NCAA both used legal and legislative leverage to lock in protection from the antitrust challenges that have dogged them for years, while Yankee Stadium\'s lockout reserves and Mattel\'s takeover buzz show how balance sheets — not just brands — now determine who survives disruption. Meanwhile, scarcity keeps repricing upward regardless of the macro picture: NHL franchises, Barcelona\'s stadium seats, and Michael Jordan\'s old jersey and Ferrari all changed hands at record or near-record prices in the same seven days.',
        ecosystemNews: [
          {
            headline: 'Enrollment Is Open For The 2026 Hello Kitty & Friends Fun Run CDMX',
            body: 'Registration is now open for the 2026 Hello Kitty & Friends Fun Run in Mexico City, Tycoon\'s Sanrio-branded road race offering 3K, 5K, and 10K distances. It\'s the clearest expression yet of Tycoon\'s Hello Kitty push doubling as a live-experience business, not just retail — arriving the same month as the new Café in Colonia Roma. Runners can register now through the link below.',
            sources: [
              { sourceName: 'Register Here — Fhinix', sourceUrl: 'https://fhinix.com/hello-kitty-and-friends-fun-run-cdmx-2026.html' }
            ]
          },
          {
            headline: 'AAA Tapes TV Show In León, Guanajuato',
            body: 'AAA taped a TV show at the Domo de la Feria in León, Guanajuato, drawing more than 4,000 fans. Dominik Mysterio and Omos defeated Rey Mysterio and El Grande Americano in the main event, while La Parka retained the AAA Latin American Championship over Mr. Iguana. Los Perros del Mal interfered mid-match, setting up a new trios bout: La Parka and Mr. Iguana teaming with the returning Niño Hamburguesa against the villains.',
            sources: [
              { sourceName: 'Ringside News', sourceUrl: 'https://www.ringsidenews.com/aaa-fox-results-stream-highlights-key-moments-october-3-2026/' }
            ]
          },
          {
            headline: 'Expo Kitty México Announces December Stop In Querétaro',
            body: 'La Expo Kitty México — an independent Sanrio fan convention unaffiliated with Tycoon — will land in Querétaro this December. It\'s a reminder of how much runway Hello Kitty still has across Mexico, arriving the same stretch Tycoon has been expanding its own licensed footprint, including the new Hello Kitty Café that opened in Mexico City\'s Colonia Roma.',
            sources: [
              { sourceName: 'El Sol de León / Diario de Querétaro', sourceUrl: 'https://oem.com.mx/diariodequeretaro/tendencias/atencion-fans-del-universo-kawaii-la-expo-kitty-mexico-llega-a-queretaro-este-diciembre-32425807' }
            ]
          }
        ],
        stories: [
          {
            order: 1,
            tag: 'Ownership',
            section: 'sports',
            accentText: '$3B',
            headline: 'NHL Valuations Climb As Islanders, MLSE Deals Close',
            emailSummary: 'The <strong>New York Islanders</strong> agreed to sell roughly 15% of the franchise to a group of investors at a <strong>$3 billion</strong> valuation, pending NHL approval — up from a $1.75 billion valuation just three years ago. Separately, <strong>Rogers Communications</strong> completed its purchase of the remaining 25% of <strong>Maple Leaf Sports & Entertainment</strong> from Kilmer Sports for <strong>C$4.35 billion</strong>, giving Rogers full ownership of the Maple Leafs, Raptors, Toronto FC and Scotiabank Arena. Sportico\'s NHL valuations have more than doubled since 2022, from a $1.01 billion league average to $2.1 billion last year.',
            whyItMatters: 'Two separate NHL ownership transactions landing the same week, both at valuations that keep climbing year over year, confirms hockey franchises are repricing as fast as any other major U.S. league\'s.',
            signalText: 'The Islanders sold a 15% stake at a $3 billion valuation.',
            sources: [
              { sourceName: 'Sportico', sourceUrl: 'https://www.sportico.com/business/team-sales/2026/new-york-islanders-nhl-stake-billion-1234945887/' },
              { sourceName: 'Yahoo Finance', sourceUrl: 'https://finance.yahoo.com/technology/articles/rogers-communications-inc-announced-today-125847702.html' }
            ],
            publishedDate: '2026-10-02'
          },
          {
            order: 2,
            tag: 'Legal',
            section: 'sports',
            accentText: '3 Lawsuits',
            headline: 'Fanatics Beats Three Antitrust Lawsuits In Federal Court',
            emailSummary: 'Federal judges in the Southern District of New York dismissed three separate antitrust lawsuits against <strong>Fanatics</strong> in a single day. Judge <strong>Laura Taylor Swain</strong> tossed a trading-card monopoly claim covering MLB, NBA and NFL cards, ruling the plaintiffs failed to show they were actually harmed. Judge <strong>Andrew Carter Jr.</strong> separately dismissed two merchandise-distribution suits, including one from wholesaler Casey\'s Distributing, finding no evidence consumers paid higher prices as a result of Fanatics\' exclusive licensing deals.',
            whyItMatters: 'The rulings establish real legal precedent that leagues can grant exclusive licensing deals — like Fanatics\' deals with the NFL, NBA, MLB and others — without that exclusivity itself being an antitrust violation.',
            signalText: 'Federal judges dismissed three separate antitrust lawsuits against Fanatics in one day.',
            sources: [
              { sourceName: 'Sportico', sourceUrl: 'https://www.sportico.com/law/analysis/2026/fanatics-legal-wins-antitrust-monopoly-lawsuits-1234946281/' },
              { sourceName: 'The Athletic', sourceUrl: 'https://www.nytimes.com/athletic/7647024/2026/09/30/fanatics-antitrust-lawsuits-topps-trading-cards/' }
            ],
            publishedDate: '2026-09-30'
          },
          {
            order: 3,
            tag: 'Regulatory',
            section: 'sports',
            accentText: '$70M',
            headline: 'Brazil Bans Sports Betting, Flutter Stock Takes Hit',
            emailSummary: 'Brazilian President <strong>Luiz Inácio Lula da Silva</strong> moved to ban sports betting and online casino gaming less than two years after legalizing the industry, citing public health concerns backed by 75% public support. The ban threatens to cut <strong>Flutter Entertainment</strong>\'s 2026 revenue by about <strong>$70 million</strong> if its Brazil business can\'t operate for the rest of the year, compounding a separate <strong>$250 million</strong> hit from India\'s own betting crackdown. Flutter shares fell nearly 8% on the news and are down more than 60% year-to-date; longtime CEO <strong>Peter Jackson</strong> is stepping down this month.',
            whyItMatters: 'Two of Flutter\'s highest-conviction international growth markets have both reversed course in the same year, undercutting the company\'s diversification strategy just as domestic prediction markets erode FanDuel\'s core U.S. business.',
            signalText: 'Brazil banned sports betting, threatening a $70 million hit to Flutter\'s 2026 revenue.',
            sources: [
              { sourceName: 'Sportico', sourceUrl: 'https://club.sportico.com/p/brazil-betting-ban-analysis-congress-college-law' },
              { sourceName: 'Sportico (Flutter)', sourceUrl: 'https://www.sportico.com/business/sports-betting/2026/flutter-brazil-india-ban-stock-fanduel-1234945940/' }
            ],
            publishedDate: '2026-09-28'
          },
          {
            order: 4,
            tag: 'Memorabilia',
            section: 'sports',
            accentText: '$12.26M',
            headline: 'Michael Jordan Memorabilia Sets Records At Joopiter Auctions',
            emailSummary: 'A Michael Jordan game-worn jersey from Game 3 of the 1998 NBA Finals sold for <strong>$12.26 million</strong> through Pharrell Williams\' auction house <strong>Joopiter</strong>, a record for a game-used NBA jersey. One day later, a 1997 Ferrari 550 Maranello Jordan once drove sold through the same platform for <strong>$2.7 million</strong> — four times its pre-sale high estimate. Both items came from seller <strong>Rob Gough</strong>, who also holds the record for the most expensive publicly known sports trading card sale.',
            whyItMatters: 'Back-to-back record sales through a single auction house show collectors are now treating entire categories of Jordan memorabilia — not just cards — as a rapidly appreciating asset class.',
            signalText: 'A Michael Jordan jersey sold for $12.26 million and his Ferrari for $2.7 million.',
            sources: [
              { sourceName: 'Sportico', sourceUrl: 'https://www.sportico.com/business/commerce/2026/michael-jordan-jersey-record-sale-last-dance-1234946172/' },
              { sourceName: 'The Athletic', sourceUrl: 'https://www.nytimes.com/athletic/7647403/2026/09/30/michael-jordan-ferrari-sale/' }
            ],
            publishedDate: '2026-09-30'
          },
          {
            order: 5,
            tag: 'Regulatory',
            section: 'sports',
            accentText: '77-22',
            headline: 'Senate Passes Protect College Sports Act In 77-22 Vote',
            emailSummary: 'The Senate passed the <strong>Protect College Sports Act</strong> 77-22, granting the NCAA a long-sought federal antitrust exemption and creating a uniform national standard for paying and governing college athletes. The bill shields the NCAA, conferences, schools and the College Sports Commission from federal lawsuits over compensation, transfer and recruitment rules, and raises the athlete revenue-sharing cap to <strong>$48.8 million</strong>. It now heads to a Republican-controlled House with a narrow six-week window to act before the current Congress adjourns.',
            whyItMatters: 'A federal antitrust shield would let the NCAA and conferences enforce pay and eligibility rules without the wave of state-law challenges that have reshaped college sports since 2021.',
            signalText: 'The Senate passed the Protect College Sports Act, giving the NCAA an antitrust exemption.',
            sourceName: 'Sportico',
            sourceUrl: 'https://www.sportico.com/leagues/college-sports/2026/protect-college-sports-act-senate-passes-antitrust-1234945916/',
            publishedDate: '2026-09-28'
          },
          {
            order: 6,
            tag: 'Attendance',
            section: 'sports',
            accentText: '71.75M',
            headline: 'MLB Attendance Extends Growth Streak To Four Seasons',
            emailSummary: 'MLB drew <strong>71,752,722</strong> fans across the 2026 regular season, topping 70 million for the third straight year and extending its attendance growth streak to four seasons, averaging <strong>29,601</strong> fans per game. The <strong>Tampa Bay Rays</strong> posted the biggest year-over-year gain, up 79.9% after returning to Tropicana Field following Hurricane Milton damage to their temporary home. The <strong>Los Angeles Dodgers</strong> remained MLB\'s attendance leader, drawing more than 4 million fans to Dodger Stadium for a second straight season.',
            whyItMatters: 'Four straight seasons of rising attendance, plus early audience gains for new media partners NBC and Netflix, gives MLB a strong revenue footing heading into contentious 2027 labor negotiations.',
            signalText: 'MLB drew 71.75 million fans in 2026, its fourth straight season of growth.',
            sourceName: 'Sports Business Journal',
            sourceUrl: 'https://www.sportsbusinessjournal.com/Articles/2026/09/28/mlb-attendance-extends-growth-streak-to-four-seasons/',
            publishedDate: '2026-09-28'
          },
          {
            order: 7,
            tag: 'Attendance',
            section: 'sports',
            accentText: '1.2M',
            headline: 'US Open Claims Record Attendance, Withholds Exact Numbers',
            emailSummary: 'The USTA announced a record <strong>1.2 million</strong> fans attended the 2026 US Open, driven partly by over 300,000 who attended the largely free Fan Week. Unlike in prior years, the USTA published only rounded estimates and declined to share exact main-draw attendance figures or explain the change, making it impossible to confirm whether the tournament actually broke last year\'s 905,255 main-draw record. The organization also omitted its usual Honey Deuce cocktail sales figures, which totaled <strong>$17 million</strong> in revenue the year before.',
            whyItMatters: 'Withholding the exact figures it has always disclosed raises the question of whether the US Open\'s own numbers are moving in a direction the USTA would rather not headline.',
            signalText: 'The USTA reported 1.2 million US Open attendees but withheld exact figures.',
            sourceName: 'Sportico',
            sourceUrl: 'https://www.sportico.com/leagues/tennis/2026/us-open-2026-attendance-record-honey-deuce-1234946159/',
            publishedDate: '2026-09-29'
          },
          {
            order: 8,
            tag: 'Finance',
            section: 'sports',
            accentText: '$120M',
            headline: 'Yankee Stadium Holds $120M Reserve For 2027 Lockout',
            emailSummary: 'With MLB\'s collective bargaining agreement expiring December 1 and a work stoppage widely expected, Yankee Stadium\'s holding company has nearly <strong>$120 million</strong> stashed across two reserve funds to cover debt service if the 2027 season is lost. The stadium carries roughly <strong>$1.2 billion</strong> in municipal bonds, with $76 million in net debt service payments this year; Fitch Ratings upgraded the debt from BBB+ to A- in May, citing those reserves. The Yankees carry 18 months of coverage, well above the roughly one-year cushion typical for newer stadium financings.',
            whyItMatters: 'Stadium debt structures built around a potential lockout show teams are now underwriting labor risk directly into their real estate financing, not just their rosters.',
            signalText: 'Yankee Stadium has nearly $120 million reserved to cover debt if 2027 is a lockout.',
            sourceName: 'Sportico',
            sourceUrl: 'https://www.sportico.com/business/real-estate/2026/yankee-stadium-reserves-debt-service-pilot-bonds-1234946190/',
            publishedDate: '2026-09-30'
          },
          {
            order: 9,
            tag: 'League Expansion',
            section: 'sports',
            accentText: '2029-30',
            headline: 'NBA Expansion In Las Vegas Could Slip To 2029-30',
            emailSummary: 'A Las Vegas NBA expansion franchise could debut in the <strong>2029-30</strong> season rather than the originally targeted 2028-29, as the league and three competing ownership groups work through where to build a new arena. The groups include Walmart heirs <strong>Nancy and Bill Laurie</strong>, Golden Knights owner <strong>Bill Foley</strong> with Jerry Colangelo, and a group led by <strong>Steve Apostolopoulos</strong>. Whoever wins the franchise faces an estimated <strong>$11-12 billion</strong> total outlay once arena construction and the expansion fee are combined.',
            whyItMatters: 'A year-long delay signals the arena, not the ownership bidding war, is now the binding constraint on the NBA\'s first expansion since 2004.',
            signalText: 'An NBA Las Vegas expansion team could debut in 2029-30 instead of 2028-29.',
            sourceName: 'Yahoo Sports (via The Athletic)',
            sourceUrl: 'https://sports.yahoo.com/articles/nba-expansion-franchise-las-vegas-174455351.html',
            publishedDate: '2026-10-02'
          },
          {
            order: 10,
            tag: 'Real Estate',
            section: 'sports',
            accentText: 'NWSL',
            headline: 'Denver Summit FC Breaks Ground On Its Own Stadium',
            emailSummary: 'Denver Summit FC broke ground on its own stadium at Santa Fe Yards, becoming only the second NWSL club with a purpose-built home for female athletes. Club president <strong>Jen Millet</strong>, previously an executive with the Golden State Warriors and Bay FC, says the project is funded with private capital, with public money going only toward land and roughly four acres of surrounding parkland. The club spent hundreds of hours with six adjacent neighborhoods to reach a community benefits agreement before construction began.',
            whyItMatters: 'Owning the building instead of renting it means Denver Summit controls its own real estate, revenue and calendar — the same independence NFL and NBA owners have taken for granted for decades.',
            signalText: 'Denver Summit FC broke ground on its own privately funded NWSL stadium.',
            sourceName: 'Sportico',
            sourceUrl: 'https://www.sportico.com/leagues/soccer/2026/why-denver-summit-building-own-stadium-nwsl-1234946236/',
            publishedDate: '2026-10-01'
          },
          {
            order: 11,
            tag: 'Media Rights',
            section: 'sports',
            headline: 'Infront Signs 8-Year Commercial Rights Deal With WTT',
            emailSummary: 'Swiss sports agency <strong>Infront</strong> signed an eight-year global marketing and commercial rights deal with the <strong>International Table Tennis Federation</strong> and <strong>World Table Tennis</strong> (WTT) — a different organization than Coco Gauff\'s World TeamTennis — running through 2034. Infront becomes WTT\'s lead commercial development agency across the WTT Finals, Grand Smashes and WTT Champions events, though ITTF World Championships rights stay with IMG until that deal expires. Financial terms were not disclosed.',
            whyItMatters: 'An eight-year commitment from a major sports marketing agency signals real confidence that table tennis can be packaged and sold commercially at a bigger scale than it has been historically.',
            signalText: 'Infront signed an eight-year global commercial rights deal with World Table Tennis.',
            sourceName: 'SportCal',
            sourceUrl: 'https://www.sportcal.com/news/infront-agrees-eight-year-commercial-rights-deal-with-ittf-wtt/',
            publishedDate: '2026-09-28'
          },
          {
            order: 12,
            tag: 'Real Estate',
            section: 'sports',
            accentText: '€700M',
            headline: 'Barcelona Launches €700M VIP Seat License Scheme',
            emailSummary: 'FC Barcelona launched a premium seat-licensing program modeled on U.S. sports venues, selling <strong>2,000</strong> VIP seats at Camp Nou for <strong>€200,000-€210,000</strong> each across 15-to-30-year terms, through partner <strong>Legends Global</strong>. The club projects the scheme will generate <strong>€700 million</strong> ($796 million) in committed revenue, adding to the €380 million already raised from an earlier 5,000-seat hospitality program. The seat licenses are part of financing the club\'s broader <strong>€1.8 billion</strong> Espai Barça renovation.',
            whyItMatters: 'Barcelona importing the American personal-seat-license model shows European clubs increasingly treating stadium seats themselves as a long-duration financial instrument, not just a ticket.',
            signalText: 'Barcelona launched a VIP seat license scheme projected to generate €700 million.',
            sourceName: 'SportCal',
            sourceUrl: 'https://www.sportcal.com/news/barcelona-look-to-raise-e700m-with-new-vip-seat-license-scheme/',
            publishedDate: '2026-09-28'
          },
          {
            order: 13,
            tag: 'League Expansion',
            section: 'sports',
            accentText: '$100M',
            headline: 'Atlanta Reveals Name, Colors For New NWSL Franchise',
            emailSummary: '<strong>Atlanta City FC</strong>, owned by Falcons owner <strong>Arthur Blank</strong>\'s AMB Sports and Entertainment, unveiled its name, crest and four-color identity ahead of its 2028 NWSL debut at Mercedes-Benz Stadium. The club broke ground on a <strong>$100 million</strong> training facility in Marietta, positioned as an economic catalyst for the Franklin Gateway corridor. Sponsor <strong>Aflac</strong> is already attached to the franchise ahead of its first match.',
            whyItMatters: 'Committing $100 million to a dedicated training facility two years before a single match is played shows ownership treating the NWSL franchise as permanent infrastructure, not an experiment.',
            signalText: 'Atlanta City FC unveiled its name and colors ahead of its 2028 NWSL debut.',
            sourceName: 'Atlanta News First',
            sourceUrl: 'https://www.atlantanewsfirst.com/2026/09/28/meet-atlanta-city-fc-new-national-womens-soccer-league-club-reveals-official-team-name-colors-branding/',
            publishedDate: '2026-09-28'
          },
          {
            order: 14,
            tag: 'League Expansion',
            section: 'sports',
            accentText: '4.1M Players',
            headline: 'TMRW Sports Adds Executives For NFL Flag Football League',
            emailSummary: '<strong>TMRW Sports</strong> hired four new executives — spanning marketing, partnerships, strategy and technology — to build out its professional flag football league developed in partnership with the <strong>NFL</strong>. The league, led by president <strong>Brendan Donohue</strong>, plans to launch before the 2028 LA Olympics with both women\'s and men\'s competition from a purpose-built stadium. Roughly <strong>4.1 million</strong> youth now play flag football in the U.S., up more than 50% since 2020.',
            whyItMatters: 'Building out a full executive team years ahead of launch signals TMRW and the NFL see flag football\'s Olympic debut as the moment to professionalize the sport commercially, not just competitively.',
            signalText: 'TMRW Sports hired four executives to build its NFL-backed flag football league.',
            sourceName: 'TMRW Sports',
            sourceUrl: 'https://tmrwsportsgroup.com/articles/2026/10/tmrw-sports-expands-leadership-team-for-new-professional-flag-football-league',
            publishedDate: '2026-10-02'
          },
          {
            order: 15,
            tag: 'Corporate',
            section: 'sports',
            accentText: '-26% China',
            headline: 'Nike Deepens Restructuring As China Sales Slide 26%',
            emailSummary: 'Nike announced more job cuts and a restructuring to three geographic regions under CEO <strong>Elliott Hill</strong>, after China sales fell <strong>26%</strong> on a constant-currency basis and the company projected a steep full-year revenue decline. The plan is expected to deliver <strong>$2.5 billion</strong> in savings through fiscal 2031, while Nike pulls online sales rights from major Chinese retail partners starting in January. The news comes weeks after French star <strong>Kylian Mbappé</strong> ended his two-decade Nike partnership to join rival <strong>On</strong>.',
            whyItMatters: 'Nine straight quarters of China decline, plus a marquee athlete defection to a smaller rival, show Nike\'s turnaround under Hill still hasn\'t found its footing nearly two years in.',
            signalText: 'Nike announced more job cuts after a 26% sales decline in China.',
            sourceName: 'Reuters',
            sourceUrl: 'https://www.reuters.com/business/retail-consumer/nike-quarterly-sales-miss-estimates-china-weakness-competition-weigh-2026-10-01/',
            publishedDate: '2026-10-01'
          },
          {
            order: 16,
            tag: 'M&A',
            section: 'entertainment',
            accentText: '$20/Share',
            headline: 'Mattel Changes CEO Amid Authentic Brands Takeover Buzz',
            emailSummary: 'Mattel named <strong>Roger Lynch</strong>, formerly CEO of Condé Nast, as its new chairman and CEO, succeeding <strong>Ynon Kreiz</strong>, who is leaving to co-run the newly merged <strong>Paramount Skydance</strong>. A day later, reports surfaced that <strong>Authentic Brands Group</strong> had discussed a takeover bid valuing Mattel above <strong>$6 billion</strong>, or at least $20/share, sending shares up 19%. Authentic Brands\' interest centers on licensing Mattel\'s toy IP, particularly Hot Wheels, into film and gaming partnerships.',
            whyItMatters: 'A same-week CEO exit and takeover approach leaves Mattel negotiating its independence from a position of real uncertainty, with its outgoing chief already headed to a direct Hollywood rival in scale.',
            signalText: 'Mattel named a new CEO as Authentic Brands explored a takeover above $6 billion.',
            sources: [
              { sourceName: 'The Hollywood Reporter', sourceUrl: 'https://www.hollywoodreporter.com/business/business-news/mattel-new-ceo-roger-lynch-conde-nast-exit-1236716965/' },
              { sourceName: 'Seeking Alpha', sourceUrl: 'https://seekingalpha.com/article/4951502-mattel-stock-ma-buzz-ceo-change-create-substantial-uncertainty' }
            ],
            publishedDate: '2026-10-01'
          },
          {
            order: 17,
            tag: 'M&A',
            section: 'entertainment',
            accentText: '$110B',
            headline: 'Paramount-WBD Merger Closes, Combined Company Is Paramount Skydance',
            emailSummary: 'Paramount\'s <strong>$110 billion</strong> acquisition of Warner Bros. Discovery has closed, with the combined company now operating as <strong>Paramount Skydance (PSKY)</strong> — confirmed this week as outgoing Mattel CEO Ynon Kreiz departed to become its co-CEO. A federal judge had approved the settlement resolving the 12-state antitrust suit, requiring film-release thresholds and an independent film fund but no asset divestitures. The deal carries a <strong>$79 billion</strong> net debt load against projected synergies of $6 billion.',
            whyItMatters: 'The merger\'s actual close — not just the settlement that cleared it — starts the clock on whether a company this large and this leveraged can deliver the synergies it promised regulators.',
            signalText: 'Paramount\'s $110 billion Warner Bros. Discovery merger closed, forming Paramount Skydance.',
            sourceName: 'SportsMediaWatch',
            sourceUrl: 'https://www.sportsmediawatch.com/2026/09/paramount-wbd-merger-anticipated-tuesday-close-consent-decree/',
            publishedDate: '2026-10-01'
          },
          {
            order: 18,
            tag: 'Live Events',
            section: 'entertainment',
            headline: 'Live Nation Backs New Creator Economy Firm Creator Nation',
            emailSummary: '<strong>Live Nation</strong> is funding <strong>Creator Nation</strong>, a new management and services firm for online creators, led by <strong>Alexis</strong> and <strong>Scott Fisher</strong>. The firm plans to acquire and grow creator-management businesses while offering à la carte support across content, brand partnerships and live events — areas Live Nation is positioned to support directly. CEO <strong>Michael Rapino</strong> says the goal is helping creators build businesses that extend offscreen into real, in-person events.',
            whyItMatters: 'The largest live-entertainment company is betting creators are the next pipeline of touring talent, giving it an early ownership stake in how that talent gets managed before it ever needs a venue.',
            signalText: 'Live Nation is funding a new creator-management firm called Creator Nation.',
            sourceName: 'The Hollywood Reporter',
            sourceUrl: 'https://www.hollywoodreporter.com/business/business-news/live-nation-backing-management-creator-nation-1236714891/',
            publishedDate: '2026-10-01'
          }
        ]
      }
    ]
  },

  // SEPTEMBER 2026
  {
    slug: 'september-2026',
    isCurrent: false,
    monthLabel: 'September 2026',
    editionTag: 'Sports · Entertainment · IP · Capital',
    publishedDate: '2026-09-27',
    dateRange: 'August 31 – September 27, 2026',
    introLine: 'Week one of September: Stan Kroenke agreed to buy the Angels at a record $4 billion valuation, Mexican investors Gonzalo Hevia Baillères and the Aramburuzabala family joined the Seattle Seahawks\' record $9.612 billion ownership group, and Carlyle, Bain and Oaktree lined up bids for a stake in Serie A\'s international media unit, while Google courted Hollywood studios for AI IP licensing, Warner Bros. Discovery\'s attempt to shelve Coyote vs. Acme backfired at the box office, and A24 unveiled Nathan Fielder\'s secret Elizabeth Holmes documentary for an October release. Week two brought LIV Golf\'s collapse into Chapter 11 bankruptcy after Saudi Arabia\'s PIF pulled its funding, a L Catterton-led consortium taking majority control of HYROX, Brazil\'s Globo restructuring as CazéTV eroded its World Cup audience, Prime Video eyeing the 2030 and 2034 World Cup rights, Julián Quiñones and Scarlett Camberos becoming the first Mexicans ever nominated for the Ballon d\'Or, and AAA\'s Triplemanía 34 crowning new Mega and Reina de Reinas champions. Week three saw Clearlake Capital take full ownership of Chelsea at a $6.7 billion valuation, Apollo Sports Capital explore an NFL investment, Netflix signal interest in bidding for men\'s World Cup rights, a Braves minority investor push for a sale ahead of a looming MLB lockout, and Kylian Mbappé leave Nike for On, while Pusha T and Pharrell launched a Lavazza coffee brand, Mike Tyson\'s Netflix docuseries and comedy special were set for October and November release, Fever raised a record $250 million round, and Tycoon opened a new Hello Kitty Café in Mexico City as MLB leaned further into the same license. Week four brought a Manchester City guilty verdict on the majority of its 115 Premier League charges, New York\'s $4.6 billion suit against Polymarket, Paramount\'s finalized $111 billion Warner Bros. Discovery settlement, RedBird Capital\'s acquisition of Puck, Coco Gauff\'s ownership stake in World Team Tennis, Apple\'s new Battersea Power Station music venue, YouTube\'s extended Coachella deal through 2030, a record $6.5 million Kobe Bryant-LeBron James card sale, and WWE x AAA x NXT\'s sold-out Worlds Collide in Chicago.',
    issues: [

      // WEEK 4
      {
        slug: 'week-4-september-2026',
        issueNumber: '4',
        weekLabel: 'Week 4',
        dateRange: 'September 21–27, 2026',
        publishedDate: '2026-09-27',
        issueTitle: 'Week 4 — September 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Regulatory rulings dominated the week — Manchester City was found guilty on the majority of its 115 Premier League charges and New York sued Polymarket for $4.6 billion — while Paramount closed its Warner Bros. Discovery settlement, RedBird bought into Puck, and Coco Gauff became a player-owner in World Team Tennis.',
        shareText: 'Man City\'s guilty verdict, New York\'s $4.6B suit against Polymarket, Paramount\'s $111B WBD settlement, RedBird\'s Puck acquisition, Coco Gauff\'s WTT ownership stake, and a record $6.5M Kobe/LeBron card sale — Week 4 September · Fillip.',
        coreSignal: 'This week\'s throughline is regulators and record prices arriving at the same time. Manchester City\'s guilty verdict and New York\'s suit against Polymarket both show sports-adjacent industries facing overdue reckonings for rules they\'d been bending. Meanwhile, capital kept flowing toward scarcity: Paramount closed its Warner Bros. Discovery settlement, RedBird bought into Puck, and a Kobe/LeBron card fetched a record $6.5 million — proof that whatever the asset, from media companies to memorabilia, buyers keep paying up. Even Coco Gauff\'s new ownership stake in WTT reflects athletes wanting equity, not just endorsement checks.',
        ecosystemNews: [
          {
            headline: 'WWE x AAA x NXT\'s Worlds Collide Sells Out Chicago-Area Arena',
            body: 'WWE, AAA, and NXT joined forces for Worlds Collide at Allstate Arena in Rosemont, Illinois, selling out the arena for the trilateral crossover show. It\'s the latest expansion of the WWE-AAA partnership this year, following AAA\'s own Triplemanía 34 in September and building on the promotion\'s growing presence on U.S. soil.',
            sources: [
              { sourceName: 'Cultaholic', sourceUrl: 'https://cultaholic.com/posts/wwe-worlds-collide-2026-results' },
              { sourceName: 'Wikipedia', sourceUrl: 'https://en.wikipedia.org/wiki/Worlds_Collide_(2026)' }
            ]
          }
        ],
        stories: [
          {
            order: 1,
            tag: 'Ownership',
            section: 'sports',
            headline: 'Coco Gauff Joins WTT Florida Flamingos As Player-Owner',
            emailSummary: 'Coco Gauff has joined the Florida Flamingos Racquet Club as both a competing player and an ownership stake holder in World Team Tennis\' relaunched league. She\'ll play the team\'s home matches on <strong>December 14–15</strong> at Amerant Bank Arena, facing Victoria Mboko and Jessica Pegula in projected lineups. WTT, originally founded by <strong>Billie Jean King</strong> in 1974, relaunches this December under new ownership with a reworked eight-player match format.',
            whyItMatters: 'It\'s a rare case of a top active athlete taking direct equity in the team she plays for, rather than just a sponsorship or ambassador role.',
            signalText: 'Coco Gauff became a player and owner of World Team Tennis\' Florida Flamingos.',
            sourceName: 'PR Newswire',
            sourceUrl: 'https://www.prnewswire.com/news-releases/coco-gauff-joins-world-team-tennis-florida-flamingos-as-player-owner-302888255.html',
            publishedDate: '2026-09-24'
          },
          {
            order: 2,
            tag: 'Regulatory',
            section: 'sports',
            accentText: '$4.6B',
            headline: 'New York Sues Polymarket For $4.6 Billion Over Gambling',
            emailSummary: 'New York Attorney General <strong>Letitia James</strong> sued Polymarket, seeking at least <strong>$4.6 billion</strong> in damages for allegedly offering unlicensed gambling in the state. The suit challenges Polymarket\'s policy of allowing users as young as 18 to bet, versus New York\'s 21-plus gambling age minimum. Polymarket countersued in federal court hours later, and New York has separately sued rival Kalshi for at least $36 billion.',
            whyItMatters: 'Prediction markets are now facing the same state-by-state legal gauntlet as early sports betting did, with damages sought in the billions before any of these platforms have settled their legal status.',
            signalText: 'New York sued Polymarket seeking at least $4.6 billion in damages.',
            sourceName: 'Front Office Sports',
            sourceUrl: 'https://frontofficesports.com/article/new-york-pulls-polymarket-into-legal-battle-with-4-6b-suit/',
            publishedDate: '2026-09-24'
          },
          {
            order: 3,
            tag: 'Regulatory',
            section: 'sports',
            accentText: '115 Charges',
            headline: 'Manchester City Found Guilty On Majority Of Financial Charges',
            emailSummary: 'An independent Premier League panel found <strong>Manchester City</strong> guilty of the majority of the <strong>115 financial rule breaches</strong> they were charged with, covering seasons up to 2017-18. City deny wrongdoing and plan to appeal; the panel\'s punishment — which could include a points deduction, large fines, or even expulsion from the league — will be released before any appeal concludes. Rival Premier League clubs have already sought legal advice on potential compensation claims.',
            whyItMatters: 'A guilty verdict on this scale threatens results and titles City won during the period in question, and opens the door to unprecedented compensation claims from rival clubs.',
            signalText: 'Manchester City was found guilty of the majority of 115 Premier League financial charges.',
            sourceName: 'Bloomberg',
            sourceUrl: 'https://www.bloomberg.com/news/articles/2026-09-25/manchester-city-found-guilty-of-nearly-all-115-charges',
            publishedDate: '2026-09-25'
          },
          {
            order: 4,
            tag: 'Memorabilia',
            section: 'sports',
            accentText: '$6.5M',
            headline: 'Kobe Bryant-LeBron James Card Sells For Record $6.5M',
            emailSummary: 'A 2007 Exquisite Collection Dual Logoman Autograph card featuring <strong>Kobe Bryant</strong> and <strong>LeBron James</strong> sold for <strong>$6,501,840</strong> at an Alt auction, the highest price ever paid for a card pairing the two players. The one-of-one card had been held in a private collection for nearly two decades before being submitted for authentication last month. It surpassed the previous Bryant/James Logoman record of $1.16 million, set just 15 months earlier.',
            whyItMatters: 'Record-setting six- and seven-figure card sales keep resetting the ceiling for sports memorabilia as an asset class, independent of anything happening on the court.',
            signalText: 'A Kobe Bryant-LeBron James autograph card sold for a record $6.5 million.',
            sourceName: 'Sports Illustrated',
            sourceUrl: 'https://www.si.com/collectibles/one-of-a-kind-kobe-lebron-dual-logoman-autograph-card-sets-new-sales-record',
            publishedDate: '2026-09-26'
          },
          {
            order: 5,
            tag: 'M&A',
            section: 'entertainment',
            accentText: '$111B',
            headline: 'Paramount Finalizes $111B Warner Bros. Discovery Settlement',
            emailSummary: 'Paramount Skydance reached a settlement with <strong>12 state attorneys general</strong>, led by California\'s <strong>Rob Bonta</strong>, clearing a path for its <strong>$111 billion</strong> acquisition of Warner Bros. Discovery. Terms include no cable network sales, independent editorial boards for CNN and CBS News, financial penalties if the combined company fails to release 30 movies a year, and a potential $1.5 billion California production commitment. The deal also carries potential divestment of a 49% Miramax stake.',
            whyItMatters: 'The settlement removes the last major regulatory obstacle to one of the largest media mergers ever, while extracting real editorial and production commitments state regulators can enforce.',
            signalText: 'Paramount settled with 12 state attorneys general over its $111 billion Warner Bros. Discovery deal.',
            sourceName: 'The Ankler',
            sourceUrl: 'https://theankler.com/paramount-settlement-whats-at-stake/',
            publishedDate: '2026-09-21'
          },
          {
            order: 6,
            tag: 'Live Events',
            section: 'entertainment',
            accentText: '600 Seats',
            headline: 'Apple Opens New Music Venue At Battersea Power Station',
            emailSummary: 'Apple opened <strong>Apple Music Hall</strong>, a <strong>600-capacity</strong> live venue at London\'s Battersea Power Station, built to double as a full production facility. The venue includes a <strong>48-speaker spatial sound system</strong>, a reconfigurable 38-foot stage, and hardwiring for 16-plus cameras feeding a dedicated broadcast control room. Performances will be livestreamed globally, letting artists leave a show with a finished Spatial Audio recording, broadcast-ready mix, and multicamera video from a single set.',
            whyItMatters: 'Apple is building owned physical infrastructure for its music business instead of just licensing content, giving it a direct hand in how premium live performances get produced and distributed.',
            signalText: 'Apple opened a 600-capacity live music venue at London\'s Battersea Power Station.',
            sourceName: 'Apple Newsroom',
            sourceUrl: 'https://www.apple.com/newsroom/2026/09/apple-opens-apple-music-hall-a-state-of-the-art-live-music-venue-in-london/',
            publishedDate: '2026-09-21'
          },
          {
            order: 7,
            tag: 'M&A',
            section: 'entertainment',
            accentText: '$250M',
            headline: 'RedBird Capital Acquires Majority Stake In Puck',
            emailSummary: '<strong>RedBird Capital Partners</strong>, led by <strong>Gerry Cardinale</strong>, agreed to acquire a majority stake in media upstart Puck at an approximately <strong>$250 million</strong> valuation, with the deal expected to close within a month pending regulatory approval. Existing investors Standard Investments and TPG are exiting, while RIT Capital remains a minority investor alongside RedBird. Cardinale also sits on Paramount\'s board as a co-control owner, a dynamic Puck\'s leadership says won\'t affect its editorial independence.',
            whyItMatters: 'RedBird now holds stakes in both Paramount and one of the media trade outlets that covers Paramount, a conflict Puck\'s leadership has to actively manage to protect its credibility.',
            signalText: 'RedBird Capital agreed to acquire a majority stake in Puck at a $250 million valuation.',
            sourceName: 'Variety',
            sourceUrl: 'https://variety.com/2026/biz/news/redbird-acquires-puck-250-million-valuation-1236874335/',
            publishedDate: '2026-09-24'
          },
          {
            order: 8,
            tag: 'Media Rights',
            section: 'entertainment',
            accentText: 'Through 2030',
            headline: 'YouTube Extends Exclusive Coachella Livestream Deal Through 2030',
            emailSummary: 'YouTube and Goldenvoice renewed their exclusive global livestream partnership for Coachella through <strong>2030</strong>, extending an arrangement that will mark <strong>15 years</strong> of streaming the festival by April 2027. The 2026 edition set a new record for the most viewers watching at one time in the history of Coachella on YouTube. Past milestone moments under the deal include Beyoncé\'s "Homecoming" set and BLACKPINK becoming the first Asian act to headline.',
            whyItMatters: 'Locking in the exclusive livestream rights through 2030 keeps YouTube as festivals\' default global distribution partner, a position competitors have been trying to challenge as live-event streaming grows.',
            signalText: 'YouTube and Goldenvoice extended their exclusive Coachella livestream partnership through 2030.',
            sourceName: 'YouTube Blog',
            sourceUrl: 'https://blog.youtube/news-and-events/made-on-youtube-coachella-exclusively-stream-youtube-2030/',
            publishedDate: '2026-09-23'
          }
        ]
      },

      // WEEK 3
      {
        slug: 'week-3-september-2026',
        issueNumber: '3',
        weekLabel: 'Week 3',
        dateRange: 'September 14–20, 2026',
        publishedDate: '2026-09-20',
        issueTitle: 'Week 3 — September 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Private capital kept circling major leagues — Clearlake took full control of Chelsea, Apollo eyed the NFL, and a Braves investor pushed for a sale — while Netflix widened its live-sports ambitions and pop culture kept finding new ways into the ballpark.',
        shareText: 'Clearlake\'s full Chelsea takeover, Apollo circling the NFL, a Braves sale push, Netflix\'s World Cup interest, Mbappé\'s Nike exit, and Hello Kitty\'s MLB and Tycoon moment — Week 3 September · Fillip.',
        coreSignal: 'This week\'s throughline is private capital treating major sports leagues as the last scarce, appreciating asset class — Clearlake bought Chelsea outright, Apollo is circling the NFL, and a Braves shareholder is urging a sale specifically because valuations may not climb forever. Media rights are following the same logic: Netflix\'s World Cup interest continues streamers\' takeover of live sports inventory. Meanwhile, pop culture licensing keeps proving its own return — Mbappé\'s brand switch, a Clipse-inspired coffee line, and Hello Kitty\'s simultaneous wins at MLB ballparks and Tycoon\'s Mexico City retail show IP travels wherever attention does.',
        ecosystemNews: [
          {
            headline: 'Hello Kitty\'s Momentum Reaches Tycoon\'s New Café And MLB Ballparks',
            body: 'Tycoon opened a new Hello Kitty Café in Mexico City\'s Colonia Roma (Cibeles) last week, extending its Sanrio retail footprint. The timing tracks a broader Hello Kitty resurgence: MLB\'s Toronto Blue Jays gave away limited-edition Hello Kitty bobbleheads to the first 15,000 fans at their September 12 Hello Kitty Day, part of a leaguewide pop-culture push where 56% of theme-night attendees last year were first-time ticket buyers.',
            sources: [
              { sourceName: 'The Japan Times', sourceUrl: 'https://www.japantimes.co.jp/sports/2026/09/20/baseball/mlb-teams-theme-nights/' }
            ]
          }
        ],
        stories: [
          {
            order: 1,
            tag: 'Ownership',
            section: 'sports',
            accentText: '$6.7B',
            headline: 'Clearlake Capital Takes Full Ownership Of Chelsea FC',
            emailSummary: '<strong>Clearlake Capital</strong> acquired the remaining Chelsea stakes held by co-owners <strong>Todd Boehly</strong> and <strong>Mark Walter</strong>, taking full control of the club. The pair\'s stakes sold for <strong>£950 million</strong> ($1.3 billion), with the club now valued at <strong>£5 billion</strong> ($6.7 billion) including debt. Boehly stepped down as chairman following the transaction, while minority owner Hansjörg Wyss retains his 12.83% stake.',
            whyItMatters: 'The deal ends the co-ownership structure that funded Chelsea\'s post-Abramovich rebuild, consolidating both decision-making and financial risk under a single private equity owner.',
            signalText: 'Clearlake Capital bought out Boehly and Walter\'s stakes in Chelsea Football Club.',
            sourceName: 'ESPN',
            sourceUrl: 'https://www.espn.com/soccer/story/_/id/49960706/chelsea-clarlake-capital-todd-boehly-mark-walter-ownership',
            publishedDate: '2026-09-16'
          },
          {
            order: 2,
            tag: 'Private Equity',
            section: 'sports',
            accentText: '$2.6B',
            headline: 'Apollo Sports Capital Explores Potential NFL Investment',
            emailSummary: '<strong>Apollo Sports Capital</strong> is taking a serious look at investing in the NFL, despite not yet being one of the league\'s approved private equity partners. The firm already holds a <strong>$2.6 billion</strong> stake tied to the New York Yankees, along with investments in Wrexham AFC and Atlético Madrid. Apollo executives say the NFL\'s revenue scale makes it a strategic target as the league continues expanding globally.',
            whyItMatters: 'NFL owners have kept private equity access more restrictive than other leagues; serious interest from a firm Apollo\'s size could pressure the league to widen its approved-investor pool.',
            signalText: 'Apollo Sports Capital is considering an investment in an NFL team.',
            sourceName: 'Front Office Sports',
            sourceUrl: 'https://frontofficesports.com/article/nfl-private-equity-nfl-apollo/',
            publishedDate: '2026-09-15'
          },
          {
            order: 3,
            tag: 'Media Rights',
            section: 'sports',
            headline: 'Netflix Signals Interest In Bidding For Men\'s World Cup Rights',
            emailSummary: 'Netflix has told FIFA it is open to bidding for men\'s World Cup media rights in the U.S., according to Netflix chief content officer <strong>Bela Bajaria</strong>. The streamer already holds English- and Spanish-language rights to the Women\'s World Cup for <strong>2027</strong> and <strong>2031</strong>, and FIFA is expected to bundle both tournaments into one rights package. A men\'s World Cup exclusively on a streaming platform would be a first for the U.S. market.',
            whyItMatters: 'If Netflix wins the bundled rights, it would end linear broadcasters\' decades-long hold on the U.S. World Cup audience and reset the price benchmark for the next rights cycle.',
            signalText: 'Netflix signaled interest in bidding for FIFA\'s men\'s World Cup U.S. media rights.',
            sourceName: 'SportsMediaWatch',
            sourceUrl: 'https://www.sportsmediawatch.com/2026/09/netflix-signal-interest-mens-world-cup-rights/',
            publishedDate: '2026-09-16'
          },
          {
            order: 4,
            tag: 'Valuation',
            section: 'sports',
            accentText: '$4B',
            headline: 'Braves Minority Investor Urges Sale Amid Lockout Fears',
            emailSummary: '<strong>Chris Colvin</strong>, founder of investment firm Breach and a minority shareholder in the Atlanta Braves, said the publicly traded team should be sold now while MLB valuations are near record highs. He cited the <strong>$3.9 billion</strong> sale of the San Diego Padres and the <strong>$4 billion</strong> sale of the Los Angeles Angels this month as comparables, plus an MLB lockout expected to begin in December. Colvin also flagged a new tax law that could cost the Braves more than <strong>$20 million</strong> annually starting next year.',
            whyItMatters: 'The Braves and Blue Jays are MLB\'s only two publicly traded teams, so this rare public call for a sale exposes ownership economics — including a new tax hit to payroll — most clubs never have to disclose.',
            signalText: 'A Braves minority investor called for the team to be sold.',
            sourceName: 'Atlanta Business Chronicle',
            sourceUrl: 'https://www.bizjournals.com/atlanta/news/2026/09/16/braves-minority-investor-urges-sale.html',
            publishedDate: '2026-09-14'
          },
          {
            order: 5,
            tag: 'Sponsorship',
            section: 'sports',
            headline: 'Kylian Mbappé Leaves Nike, Signs With Swiss Brand On',
            emailSummary: '<strong>Kylian Mbappé</strong> has ended his sponsorship with Nike to become a global ambassador for Swiss sportswear brand <strong>On</strong>, which is entering the football market. On appointed <strong>Thierry Henry</strong> as director of football alongside the signing. Mbappé will work directly with On\'s product development team, following Barcelona\'s Lamine Yamal in leaving Nike this year.',
            whyItMatters: 'On is a niche running-shoe brand with no football history; landing the world\'s highest-profile player signals it\'s willing to spend heavily to buy instant credibility in a new category.',
            signalText: 'Kylian Mbappé left Nike to become a global ambassador for On.',
            sourceName: 'ESPN',
            sourceUrl: 'https://www.espn.com/soccer/story/_/id/49972427/kylian-mbappe-leaves-nike-signs-sponsor-on',
            publishedDate: '2026-09-18'
          },
          {
            order: 6,
            tag: 'Brand Partnership',
            section: 'entertainment',
            headline: 'Pusha T And Pharrell Launch Coffee Brand With Lavazza',
            emailSummary: 'Pusha T and Pharrell Williams partnered with Italian coffee roaster <strong>Lavazza</strong> to launch Grindin\' Coffee, named for the 2002 Clipse track "Grindin\'." The line includes dark and medium roast blends sold as whole bean or ground coffee. The packaging references the song that helped define early-2000s hip-hop production.',
            whyItMatters: 'It\'s another example of legacy music IP being licensed directly into a consumer product line, letting an artist monetize catalog nostalgia outside of streaming and touring revenue.',
            signalText: 'Pusha T and Pharrell launched a coffee brand with Lavazza.',
            sourceName: 'Da Vinci Magazine',
            sourceUrl: 'https://davincimagazine.com/pusha-t-pharrell-grindin-coffee-lavazza/',
            publishedDate: '2026-09-14'
          },
          {
            order: 7,
            tag: 'Streaming Content',
            section: 'entertainment',
            headline: 'Mike Tyson Docuseries And Comedy Special Set For Netflix',
            emailSummary: 'Netflix will release a four-part documentary titled <strong>"Tyson"</strong> on October 13, exploring Mike Tyson\'s rise, decline and cultural impact. A separate one-man comedy special, "Mike Tyson: Return of the Mike," filmed at Seminole Hard Rock Hotel & Casino, premieres November 3. Tyson\'s wife, Lakiha Spicer, directed the comedy special.',
            whyItMatters: 'It\'s Netflix doubling down on a single athlete\'s story across two different formats in the same platform window, testing how far one name\'s IP can stretch across genres.',
            signalText: 'Netflix will release a Mike Tyson docuseries and a comedy special.',
            sourceName: 'The Ring',
            sourceUrl: 'https://www.ringmagazine.com/news/mike-tyson-docuseries-plus-one-man-show-coming-to-netflix-5MavSzotyX6BFpZ0tQJl3X',
            publishedDate: '2026-09-19'
          },
          {
            order: 8,
            tag: 'Live Events',
            section: 'entertainment',
            accentText: '$250M',
            headline: 'Fever Raises Record $250M Round Led By EQT',
            emailSummary: 'Live-entertainment platform Fever raised <strong>$250 million</strong> led by <strong>EQT</strong>, with Point72 Private Investments and Baillie Gifford also participating — the largest funding round ever for a live-entertainment tech company. Fever says it has tripled revenue over three years while staying EBITDA-positive across more than 55 countries. The company also announced a new partnership naming it an Official Supplier to Formula 1 through 2031.',
            whyItMatters: 'The raise is a direct bet that in-person, AI-resistant experiences — not content — are where entertainment capital wants to be deployed next.',
            signalText: 'Fever raised a $250 million funding round led by EQT.',
            sourceName: 'Fever Newsroom',
            sourceUrl: 'https://newsroom.feverup.com/en-US/271038-fever-raises-record-250m-led-by-eqt-in-a-bet-on-what-ai-can-t-replace-live-experiences/',
            publishedDate: '2026-09-17'
          }
        ]
      },

      // WEEK 2
      {
        slug: 'week-2-september-2026',
        issueNumber: '2',
        weekLabel: 'Week 2',
        dateRange: 'September 7 – 14, 2026',
        publishedDate: '2026-09-14',
        issueTitle: 'Week 2 — September 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'A week defined by ownership changing hands — LIV Golf collapsed into bankruptcy, HYROX changed owners, and CazéTV overtook Globo for Brazil\'s World Cup audience — while AAA delivered its biggest night of the year at Triplemanía 34.',
        shareText: 'LIV Golf\'s bankruptcy, HYROX\'s new ownership group, Globo vs. CazéTV in Brazil, Prime Video eyeing the World Cup, and AAA\'s Triplemanía 34 — Week 2 September · Fillip.',
        coreSignal: 'This week\'s throughline is capital rotating out of centralized, sovereign-backed or broadcast-incumbent models and into founder- and community-aligned ones. LIV Golf\'s bankruptcy ends a five-year experiment in buying a league into relevance; HYROX\'s new ownership hands control back to its founders alongside consumer-focused capital; Pukkelpop keeps its founder in charge despite Live Nation\'s ownership; and CazéTV, not Globo, is now capturing Brazil\'s World Cup audience. Even Prime Video\'s World Cup interest reflects streamers, not legacy broadcasters, setting the next rights cycle\'s price floor.',
        latamAngle: 'Brazil is this week\'s clearest case study in how fast sports-media incumbency can erode. Globo — the country\'s dominant broadcaster for decades — restructured its Rights and Distribution leadership and lost three veteran directors just weeks after ceding exclusive World Cup rights to CazéTV, the YouTube-native streamer led by creator Casimiro Miguel. Globo\'s own numbers tell the story: its share of Brazil\'s paid-TV World Cup audience fell from 22% in 2022 to 15% in 2026, while CazéTV\'s share jumped from zero to 44%. Globo insists the reorg reflects corporate strategy, not competitive pressure — but a creator-led platform taking nearly half of pay-TV viewership from a legacy network is a genuine structural shift in Latin America\'s largest media market.',
        ecosystemNews: [
          {
            headline: 'AAA\'s Triplemanía 34 Crowns New Mega And Reina De Reinas Champions',
            body: 'AAA\'s Triplemanía 34 spanned two nights — September 11 in Las Vegas and September 13 at Arena Ciudad de México. On Night 2, El Grande Americano defeated Dominik Mysterio in a chaotic no-rules match to capture the Megacampeonato, with Rey Mysterio counting the pinfall himself. La Catalina also dethroned Flammer that night, ending her 1,128-day reign as Reina de Reinas Champion. She\'ll defend the title against WWE\'s Roxanne Perez at Worlds Collide.',
            sources: [
              { sourceName: 'ESPN México', sourceUrl: 'https://www.espn.com.mx/luchalibre/nota/_/id/17255134/triplemania-34-el-grande-americano-dominik-mysterio-megacampeon-aaa' },
              { sourceName: 'OutKick', sourceUrl: 'https://www.foxnews.com/outkick-sports/la-catalina-ends-flammers-1128-day-reign-aaa-reina-de-reinas-champion-triplemania-34' },
              { sourceName: 'WWE.com', sourceUrl: 'https://www.wwe.com/shows/aaa/triplemania-34/2026-09-11' }
            ]
          }
        ],
        stories: [
          {
            order: 1,
            tag: 'Media Rights',
            section: 'sports',
            accentText: '$1.5–2B',
            headline: 'Prime Video Eyes Bid For 2030, 2034 World Cup Rights',
            emailSummary: '<strong>Prime Video</strong>\'s U.S. head <strong>Jay Marine</strong> said at Bloomberg\'s Power Players conference the streamer is "looking at" bidding for World Cup media rights, calling it "an incredible property." Media executives are budgeting <strong>$1.5 billion to $2 billion</strong> per tournament for combined English and Spanish-language rights to the <strong>2030</strong> (Spain, Portugal, Morocco) and <strong>2034</strong> tournaments, with FIFA planning to open formal bidding within the next several months.',
            whyItMatters: 'Netflix, Disney, YouTube, Fox, ESPN and NBC are also circling the rights, signaling the next World Cup cycle could be as much a streaming war as a broadcast one.',
            signalText: 'Media executives are budgeting $1.5 billion to $2 billion per World Cup tournament in rights.',
            sourceName: 'Yahoo Sports',
            sourceUrl: 'https://sports.yahoo.com/articles/prime-video-expresses-interest-world-153028410.html',
            publishedDate: '2026-09-11'
          },
          {
            order: 2,
            tag: 'Bankruptcy',
            section: 'sports',
            accentText: '$5–8B',
            headline: 'LIV Golf Files For Chapter 11 Bankruptcy Protection',
            emailSummary: '<strong>LIV Golf</strong> filed for Chapter 11 bankruptcy in New Jersey after Saudi Arabia\'s <strong>Public Investment Fund</strong> halted funding in <strong>April 2026</strong> and governor <strong>Yasir Al-Rumayyan</strong> resigned from the league\'s board. The league ended its 2026 season early, laid off most staff, and left players including <strong>Jon Rahm</strong>, <strong>Bryson DeChambeau</strong>, <strong>Dustin Johnson</strong> and <strong>Cam Smith</strong> owed millions. PIF spent an estimated <strong>$5 billion to $8 billion</strong> on LIV since 2021.',
            whyItMatters: 'The bankruptcy voids existing player contracts and opens the door to a 2027 relaunch under new ownership — a rare case of a sovereign-wealth-backed league failing outright.',
            signalText: 'LIV Golf filed for Chapter 11 bankruptcy after Saudi Arabia\'s PIF withdrew funding.',
            sourceName: 'OutKick',
            sourceUrl: 'https://www.foxnews.com/outkick-sports/liv-golf-files-bankruptcy-saudi-fund-pulls-support-leaving-players-owed-millions-unpaid-money',
            publishedDate: '2026-09-08'
          },
          {
            order: 3,
            tag: 'Ownership',
            section: 'sports',
            accentText: '1.4M',
            headline: 'L Catterton Consortium Buys Majority Stake In HYROX',
            emailSummary: 'A consortium led by <strong>L Catterton</strong>, alongside HYROX founders <strong>Christian Toetzke</strong> and <strong>Moritz Fürste</strong> and Jeffrey Katzenberg\'s <strong>WndrCo</strong>, acquired <strong>Infront Sports & Media</strong>\'s majority stake in HYROX. Infront had been majority owner since October 2022. HYROX ran more than <strong>100 events</strong> across <strong>30+ countries</strong> in the 2025/26 season, drawing <strong>1.4 million</strong> participants and 1.5 million spectators. Financial terms were not disclosed.',
            whyItMatters: 'Consumer-investment capital replacing a sports-media agency as HYROX\'s controlling owner signals the hybrid-fitness format is being repositioned for scale and an eventual Olympic push.',
            signalText: 'A consortium led by L Catterton acquired Infront\'s majority stake in HYROX.',
            sourceName: 'SportsPro',
            sourceUrl: 'https://www.sportspro.com/announcements/spotlight-agency/consortium-led-by-l-catterton-in-partnership-with-hyrox-founders-acquires-infronts-majority-stake-in-hyrox/',
            publishedDate: '2026-09-08'
          },
          {
            order: 4,
            tag: 'Media Rights',
            section: 'sports',
            accentText: '44%',
            headline: 'Globo Restructures As CazéTV Erodes World Cup Share',
            emailSummary: '<strong>Grupo Globo</strong> unified its Rights and Distribution departments under a single executive and lost three long-tenured directors, including 30- and 45-year veterans. President <strong>João Roberto Marinho</strong> denied the shake-up was a reaction to <strong>CazéTV</strong>, calling it a "new organizational structure aligned with corporate strategy." Globo\'s World Cup audience fell from <strong>98%</strong> open-TV / <strong>22%</strong> pay-TV in 2022 to <strong>82%</strong> / <strong>15%</strong> in 2026, while CazéTV — led by creator <strong>Casimiro Miguel</strong> — jumped from 0% to <strong>44%</strong> pay-TV share.',
            whyItMatters: 'A YouTube-native streamer taking nearly half of pay-TV World Cup viewership from Brazil\'s dominant broadcaster is a concrete marker of how fast sports-media incumbency can erode in Latin America.',
            signalText: 'CazéTV\'s share of Brazil\'s paid-TV World Cup audience rose from 0% to 44%.',
            sourceName: 'Playbook',
            sourceUrl: 'https://www.playbook.la/articulo/globo-reestructura-su-negocio-y-niega-que-sea-por-cazetv',
            publishedDate: '2026-09-04'
          },
          {
            order: 5,
            tag: 'Recognition',
            section: 'sports',
            accentText: '33 Goals',
            headline: 'Quiñones, Camberos Become First Mexicans Nominated For Ballon d\'Or',
            emailSummary: '<strong>Julián Quiñones</strong>, top scorer at Saudi Arabia\'s <strong>Al Qadsiah</strong> with <strong>33 goals</strong> last season, was named among the 30 men\'s Ballon d\'Or nominees. <strong>Scarlett Camberos</strong> and <strong>Club América</strong> were also nominated, for women\'s player and best club respectively, after Camberos led América to the Clausura 2026, Concacaf W Champions Cup and Campeón de Campeonas titles. It is the first time a Mexican player and club have been nominated. France Football holds the ceremony <strong>October 26</strong> in London.',
            whyItMatters: 'Individual and club recognition on football\'s biggest stage raises the international visibility — and commercial profile — of Mexican football for the first time.',
            signalText: 'Julián Quiñones and Scarlett Camberos became the first Mexican man and woman nominated for the Ballon d\'Or.',
            sourceName: 'La Jornada',
            sourceUrl: 'https://www.jornada.com.mx/noticia/2026/09/08/deportes/mexicanos-julian-quinones-y-scarlett-cambero-entre-los-nominados-al-balon-de-oro',
            publishedDate: '2026-09-08'
          },
          {
            order: 6,
            tag: 'Live Events',
            section: 'entertainment',
            accentText: '10 Years',
            headline: 'Live Nation\'s Pukkelpop Deal Clears Belgian Antitrust Probe',
            emailSummary: 'Belgium\'s Competition Authority closed an investigation into <strong>Live Nation</strong>\'s festival consolidation — it already runs <strong>Rock Werchter</strong> and <strong>Graspop Metal Meeting</strong> — without finding infringement, after a deal guaranteeing founder <strong>Chokri Mahassine</strong>\'s operational entity at least <strong>ten years</strong> of independent control over Pukkelpop\'s programming, bookings and ticket pricing, with a possible five-year extension. The probe, opened in <strong>November 2025</strong>, examined whether Live Nation\'s vertical integration across booking, venues and ticketing could inflate prices or limit rivals\' access to artists.',
            whyItMatters: 'Regulators scrutinizing Live Nation\'s festival consolidation — even when clearing it — signals growing antitrust attention on live-event vertical integration beyond the U.S. DOJ case.',
            signalText: 'Belgium\'s Competition Authority closed its Live Nation antitrust probe without finding infringement.',
            sourceName: 'Antitrust Intelligence',
            sourceUrl: 'https://antitrust-intelligence.com/ten-year-independence-for-pukkelpop-in-live-nation-deal/',
            publishedDate: '2026-09-11'
          },
          {
            order: 7,
            tag: 'Content Launch',
            section: 'entertainment',
            headline: 'WWE Launches First Spanish-Language Podcast With Fanatics',
            emailSummary: '<strong>WWE</strong> and <strong>Fanatics</strong> launched <strong>"WWE Ahora,"</strong> WWE\'s first-ever Spanish-language podcast, hosted by <strong>Andrea Bazarte</strong> and <strong>Eduardo Bates</strong>. Video episodes air weekly on the WWE Español YouTube channel, with audio versions coming to major podcast platforms. The debut episode released <strong>September 10</strong>, timed to AAA\'s Triplemanía 34 weekend, and covers both WWE and AAA storylines.',
            whyItMatters: 'A dedicated Spanish-language show tying WWE content to its AAA partnership is a direct bet on deepening its Latin American and U.S. Hispanic fanbase through owned media.',
            signalText: 'WWE and Fanatics launched WWE\'s first Spanish-language podcast, WWE Ahora.',
            sourceName: 'PWMania',
            sourceUrl: 'https://www.pwmania.com/wwe-launches-first-ever-spanish-language-podcast-wwe-ahora',
            publishedDate: '2026-09-10'
          },
          {
            order: 8,
            tag: 'Brand Partnership',
            section: 'entertainment',
            headline: 'Sony And Hello Kitty Launch Limited Headphone Collection',
            emailSummary: '<strong>Sony Electronics</strong> partnered with <strong>Sanrio</strong> on a limited-edition Hello Kitty collaboration across three headphone models — the <strong>WH-1000XM6</strong>, <strong>WH-CH730N</strong> and <strong>WH-CH530</strong> — sold exclusively through the Sony Store in select pink and black colorways. Each bundle includes a Hello Kitty carrying case and tote bag. Pre-orders open later this holiday season in limited quantities, with availability varying by market.',
            whyItMatters: 'A premium electronics brand building an exclusive retail bundle around Hello Kitty shows Sanrio\'s licensing reach extending beyond apparel and toys into higher-margin consumer tech.',
            signalText: 'Sony and Sanrio launched a limited-edition Hello Kitty headphone collection.',
            sourceName: 'PR Newswire',
            sourceUrl: 'https://www.prnewswire.com/news-releases/sony-electronics-and-hello-kitty-team-up-for-limited-edition-headphone-collection-302871117.html',
            publishedDate: '2026-09-07'
          }
        ]
      },

      // WEEK 1
      {
        slug: 'week-1-september-2026',
        issueNumber: '1',
        weekLabel: 'Week 1',
        dateRange: 'August 31 – September 7, 2026',
        publishedDate: '2026-09-07',
        issueTitle: 'Week 1 — September 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Week one of September: Stan Kroenke agreed to buy the Angels at a record $4 billion valuation, Mexican investors Gonzalo Hevia Baillères and the Aramburuzabala family joined the Seattle Seahawks\' record $9.612 billion ownership group, and Carlyle, Bain and Oaktree lined up bids for a stake in Serie A\'s international media unit, while Google courted Hollywood studios for AI IP licensing, Warner Bros. Discovery\'s attempt to shelve Coyote vs. Acme backfired at the box office, and A24 unveiled Nathan Fielder\'s secret Elizabeth Holmes documentary for an October release.',
        shareText: 'Kroenke buys the Angels for a record $4B, Mexican investors join the Seahawks\' $9.612B ownership group, PE firms circle Serie A\'s media unit, WBD\'s Coyote vs. Acme write-off backfires at the box office, and A24 sets an October release for Nathan Fielder\'s secret Elizabeth Holmes doc — Week 1 September · Fillip.',
        coreSignal: 'Every deal this week points the same direction: rights holders are pulling distribution and ownership closer to themselves instead of renting it out. The NHL and Spurs moved local broadcasts onto direct-to-consumer platforms, Serie A is shopping outside capital to fund its own media unit, and Kroenke and the Seahawks\' new Mexican co-owners bought straight into franchise equity at record prices. Even in entertainment, Google is trying to license IP directly from studios rather than build around it, and WBD\'s attempt to write off Coyote vs. Acme backfired the moment fans forced it back into theaters.',
        latamAngle: 'This week\'s clearest LatAm signal comes from the Seattle Seahawks\' record $9.612 billion sale, where Gonzalo Hevia Baillères and the Aramburuzabala family joined the ownership group as co-owners — not as sponsors or spectators, but as equity holders in the NFL\'s most expensive franchise transaction ever. It\'s a rare instance of Mexican private capital taking a direct stake inside a major U.S. sports league\'s ownership structure, at the same moment record valuations are resetting across American sports, as with Kroenke\'s $4 billion Angels purchase this same week. Mexican capital is no longer just buying media rights or sponsorship — it\'s buying into the ownership tables themselves.',
        ecosystemNews: [
          {
            headline: 'TripleManía 34 Full Match Card Announced',
            body: 'AAA unveiled the complete match card for TripleManía 34, spanning two nights: September 11 in Las Vegas (MGM Grand Garden Arena) and September 13 in Mexico City (Arena Ciudad de México). Night one headlines with Rey Mysterio vs. Omos, with the loser facing suspension or expulsion from AAA. Night two features the AAA Megachampionship between Dominik Mysterio and El Grande Americano, plus a 15-man Copa Bardahl.',
            sourceName: 'Récord',
            sourceUrl: 'https://www.record.com.mx/historia/carteleras-oficiales-triplemania-34-2026090606151500888'
          }
        ],
        stories: [
          {
            order: 1,
            tag: 'Media Rights',
            section: 'sports',
            accentText: '6 Teams',
            headline: 'NHL Adds Prime Video Local Streaming For Six Teams',
            emailSummary: 'Prime Video will stream local broadcasts for six NHL teams — the <strong>Columbus Blue Jackets</strong>, <strong>Anaheim Ducks</strong>, <strong>Carolina Hurricanes</strong>, <strong>Minnesota Wild</strong>, <strong>St. Louis Blues</strong> and <strong>Dallas Stars</strong> — starting with the <strong>2026-27</strong> season. The multi-year deal adds to Prime Video\'s existing national Wednesday-night NHL package, which already runs through <strong>2037-38</strong> under a 12-year agreement with Rogers. Each team will announce its own local package separately.',
            whyItMatters: 'The deal extends Amazon\'s NHL footprint from national broadcast windows into team-level local rights, a category traditionally held by regional sports networks.',
            signalText: 'Prime Video will stream local broadcasts for six NHL teams starting in 2026-27.',
            sourceName: 'The Hockey News',
            sourceUrl: 'https://thehockeynews.com/news/latest-news/nhl-announces-prime-video-will-stream-local-broadcasts-for-six-teams-in-multi-year-partnership',
            publishedDate: '2026-09-02'
          },
          {
            order: 2,
            tag: 'Media Rights',
            section: 'sports',
            accentText: '$120',
            headline: 'Spurs Name DAZN Exclusive Streaming Home For Local Games',
            emailSummary: 'The <strong>San Antonio Spurs</strong> named <strong>DAZN</strong> the exclusive streaming home for games not carried nationally, starting with the 2026-27 season. A monthly pass costs <strong>$19.99</strong> and a season pass <strong>$120</strong>, with discounts for season-ticket holders and fan-club members; an "Ultimate" tier adds more content for <strong>$24.99</strong> monthly or <strong>$140</strong> per season. The package also covers select San Antonio FC and Austin Spurs G League games, plus 22 games airing over-the-air locally.',
            whyItMatters: 'The deal moves a major U.S. sports franchise\'s local rights onto a direct-to-consumer streaming platform instead of a traditional regional sports network.',
            signalText: 'The San Antonio Spurs named DAZN their exclusive local streaming partner for 2026-27.',
            sourceName: 'KSAT',
            sourceUrl: 'https://www.ksat.com/sports/2026/09/03/san-antonio-spurs-announce-dazn-as-streaming-home-for-non-national-games/',
            publishedDate: '2026-09-03'
          },
          {
            order: 3,
            tag: 'Ownership',
            section: 'sports',
            accentText: '$4B',
            headline: 'Stan Kroenke To Buy Angels At Record $4 Billion',
            emailSummary: '<strong>Stan Kroenke</strong>, through <strong>Kroenke Sports & Entertainment</strong>, agreed to buy a controlling interest in the <strong>Los Angeles Angels</strong> from longtime owner <strong>Arte Moreno</strong> at a <strong>$4 billion</strong> valuation — a record for an MLB franchise sale, surpassing the Padres\' <strong>$3.9 billion</strong> mark set earlier this year. The deal is expected to close in <strong>Q1 2027</strong> pending MLB approval. Kroenke already owns the Rams, Nuggets, Avalanche, Colorado Rapids and Arsenal.',
            whyItMatters: 'The sale sets a new MLB valuation ceiling and hands one of the sport\'s most talent-rich but underperforming franchises to an owner with a track record of turning around the Rams.',
            signalText: 'Stan Kroenke agreed to buy the Los Angeles Angels at a record $4 billion valuation.',
            sourceName: 'ESPN',
            sourceUrl: 'https://www.espn.com/mlb/story/_/id/49795578/kroenke-buy-controlling-interest-angels-moreno',
            publishedDate: '2026-09-01'
          },
          {
            order: 4,
            tag: 'Ownership',
            section: 'sports',
            accentText: '$9.612B',
            headline: 'Mexican Businesspeople Join Ownership Group Of Seattle Seahawks',
            emailSummary: '<strong>Gonzalo Hevia Baillères</strong> and the <strong>Aramburuzabala family</strong> became co-owners of the <strong>Seattle Seahawks</strong> as part of the team\'s record <strong>$9.612 billion</strong> sale, the highest price ever paid for an NFL franchise. The transaction closed on <strong>September 3</strong> after NFL owners approved it on <strong>August 26</strong>. The <strong>Khosla family</strong>, led by <strong>Vinod Khosla</strong>, remains the majority owner, alongside investors <strong>Mark Stevens</strong>, <strong>Penny Pritzker</strong> and <strong>Sixth Street</strong>.',
            whyItMatters: 'The stake marks a rare instance of Mexican capital taking a direct ownership position inside an NFL franchise, in the league\'s most expensive sale ever.',
            signalText: 'Mexican businesspeople became co-owners of the Seattle Seahawks in a record $9.612 billion sale.',
            sourceName: 'Fox Sports México',
            sourceUrl: 'https://www.foxsports.com.mx/2026/09/03/nfl-empresarios-mexicanos-son-nuevos-copropietarios-de-los-seattle-seahawks/',
            publishedDate: '2026-09-03'
          },
          {
            order: 5,
            tag: 'Private Equity',
            section: 'sports',
            accentText: '€3–4B',
            headline: 'Carlyle, Bain, Oaktree Ready Bids For Serie A Media Unit',
            emailSummary: 'Private equity firms <strong>Carlyle</strong>, <strong>Bain Capital</strong>, <strong>Oaktree</strong> and Italian firm <strong>Nextalia</strong> are preparing bids for a minority stake in the company holding <strong>Serie A</strong>\'s international media, betting and sponsorship rights, Reuters reported. Binding bids for a <strong>10% to 20%</strong> stake were due <strong>September 4</strong>, with the unit valued at <strong>€3 billion to €4 billion</strong> on roughly <strong>€200 million</strong> in core earnings. <strong>JP Morgan</strong> is advising the process; any deal needs approval from at least 14 of Serie A\'s 20 clubs.',
            whyItMatters: 'The sale would mirror recent private equity moves into Spanish and French league media rights, and tests whether Serie A\'s clubs can finally agree on outside capital after a 2021 attempt collapsed.',
            signalText: 'Carlyle, Bain and Oaktree are preparing bids for a stake in Serie A\'s media unit.',
            sourceName: 'Reuters',
            sourceUrl: 'https://economictimes.indiatimes.com/news/international/business/private-equity-firms-carlyle-bain-oaktree-readying-bids-for-serie-a-international-media-unit-sources-say/articleshow/133723087.cms',
            publishedDate: '2026-09-03'
          },
          {
            order: 6,
            tag: 'Sponsorship',
            section: 'sports',
            headline: 'Nike-London City Lionesses Deal Is Biggest In Women\'s Football',
            emailSummary: '<strong>London City Lionesses</strong> owner <strong>Michele Kang</strong> said the club\'s new front-of-shirt deal with <strong>Nike</strong> is the largest in women\'s football, surpassing even some <strong>Premier League</strong> men\'s shirt deals. It also beats the roughly <strong>$4 million</strong> shirt deal held by the incoming NWSL Atlanta franchise, previously believed to be the largest in the women\'s game. Kang, who also owns Lyon and the Washington Spirit, took over London City in 2023 and has since signed <strong>Alexia Putellas</strong>, <strong>Mapi León</strong>, <strong>Mary Earps</strong> and <strong>Kadidiatou Diani</strong>.',
            whyItMatters: 'The deal resets the ceiling for what a standalone women\'s football shirt sponsorship can command, independent of any tie to a men\'s team.',
            signalText: 'Nike\'s shirt deal with London City Lionesses is the largest in women\'s football.',
            sourceName: 'BBC Sport',
            sourceUrl: 'https://www.bbc.com/sport/football/articles/cdj4lgdgnx0o',
            publishedDate: '2026-09-03'
          },
          {
            order: 7,
            tag: 'Distribution',
            section: 'entertainment',
            headline: 'FOX Channels Launch On Izzi And Sky In Mexico',
            emailSummary: '<strong>FOX</strong> launched its channels on Mexican pay-TV providers <strong>izzi</strong> (channels 502 and 540) and <strong>Sky</strong> (channels 1551 and 1565) starting <strong>August 31</strong>, expanding its distribution footprint in the country. The channels carry <strong>NFL</strong>, <strong>Liga MX</strong>, <strong>Liga MX Femenil</strong>, <strong>UEFA Champions League</strong>, <strong>MLB</strong> and <strong>Lucha Libre AAA</strong>, among other programming, alongside FOX\'s own original shows and its <strong>FOX One</strong> streaming platform.',
            whyItMatters: 'The expansion fills a gap in Mexican pay-TV distribution left when Fox Sports México — a separate, financially struggling broadcaster — exited these same platforms just one day earlier.',
            signalText: 'FOX launched its channels on Mexico\'s izzi and Sky pay-TV platforms.',
            sourceName: 'Récord',
            sourceUrl: 'https://www.record.com.mx/historia/fox-llega-a-izzi-y-sky-estos-son-los-canales-donde-podras-ver-nfl-liga-mx-y-champions-league-2026083115570535487',
            publishedDate: '2026-08-31'
          },
          {
            order: 8,
            tag: 'IP Licensing',
            section: 'entertainment',
            accentText: '$40M/Character',
            headline: 'Google Courts Hollywood Studios For AI IP Licensing',
            emailSummary: '<strong>Google</strong> executives have approached major studios including <strong>Disney</strong>, <strong>Universal</strong> and <strong>Warner Bros. Discovery</strong> about licensing character IP for use in its AI models, though no agreements have been finalized. An AI company licensing a studio character could pay roughly <strong>$40 million per character</strong> on average. The outreach comes even as studios sue AI companies over copyright — Disney previously sent Google a cease-and-desist over unauthorized use of its material for AI training — and follows Google\'s <strong>$75 million</strong> investment in A24 and Netflix\'s <strong>$587 million</strong> acquisition of Ben Affleck\'s AI startup InterPositive.',
            whyItMatters: 'The talks show studios and AI companies moving toward a licensing market for character IP even while locked in active copyright litigation over the same content.',
            signalText: 'Google is licensing Hollywood character IP for AI models at roughly $40 million per character.',
            sourceName: 'Yahoo Finance',
            sourceUrl: 'https://finance.yahoo.com/technology/ai/articles/hollywood-studios-sued-over-ai-100000457.html',
            publishedDate: '2026-08-31'
          },
          {
            order: 9,
            tag: 'Box Office',
            section: 'entertainment',
            accentText: '$22M+',
            headline: 'Coyote Vs. Acme\'s Box Office Exposes WBD\'s Write-Off Plan',
            emailSummary: '<strong>Coyote vs. Acme</strong> opened to <strong>$15.9 million</strong> at the domestic box office — beating Ridley Scott\'s <strong>The Dog Stars</strong> — and has since crossed <strong>$22 million</strong> worldwide. <strong>Warner Bros. Discovery</strong> had originally planned to shelve the finished film entirely as a tax write-off before <strong>Ketchup Entertainment</strong> acquired it and gave it a theatrical release instead.',
            whyItMatters: 'The film\'s box office success after WBD tried to write it off undercuts the studio\'s tax-driven shelving strategy, following the same path as Batgirl before it.',
            signalText: 'Coyote vs. Acme crossed $22 million worldwide after Warner Bros. Discovery nearly shelved it.',
            sourceName: 'Inverse',
            sourceUrl: 'https://www.inverse.com/entertainment/coyote-vs-acme-box-office',
            publishedDate: '2026-09-03'
          },
          {
            order: 10,
            tag: 'Distribution',
            section: 'entertainment',
            headline: 'A24 To Release Nathan Fielder\'s Elizabeth Holmes Documentary In October',
            emailSummary: '<strong>A24</strong> will theatrically release <strong>"You Can See Everything,"</strong> a nearly three-hour documentary about convicted Theranos founder <strong>Elizabeth Holmes</strong>, in <strong>October</strong>. Co-directed by <strong>Nathan Fielder</strong> and <strong>Lance Oppenheim</strong>, the film was shot largely in secret over three years and premiered as a surprise selection at the <strong>Telluride Film Festival</strong>. Holmes was convicted in 2022 on four counts of investor fraud and sentenced to more than <strong>11 years</strong> in federal prison.',
            whyItMatters: 'The deal gives A24 another high-profile awards-season documentary built around real-world notoriety, extending the studio\'s strategy of turning true-crime subjects into theatrical events rather than streaming content.',
            signalText: 'A24 will theatrically release Nathan Fielder\'s Elizabeth Holmes documentary in October.',
            sourceName: 'Los Angeles Times',
            sourceUrl: 'https://www.latimes.com/entertainment-arts/movies/story/2026-09-07/nathan-fielder-elizabeth-holmes-doc-you-can-see-everything-surprises-telluride',
            publishedDate: '2026-09-07'
          }
        ]
      }
    ]
  },

  // AUGUST 2026
  {
    slug: 'august-2026',
    isCurrent: false,
    monthLabel: 'August 2026',
    editionTag: 'Sports · Entertainment · IP · Capital',
    publishedDate: '2026-08-31',
    dateRange: 'August 2–31, 2026',
    introLine: 'Weeks 1–2 of August: Becle\'s Juan Domingo Beckmann bought a 6% stake in LAFC at a $1.25 billion valuation while Mexico\'s own Fox Sports collapsed under debt, Jeff Bezos and Eduardo Saverin closed in on a $6 billion stake in Liverpool, LIV Golf replaced its Saudi backer with an unnamed investor, MLB\'s players and owners dug in over a hard salary cap that could cost part of the 2027 season, and Spider-Man: Brand New Day helped push the domestic summer box office toward $4 billion for the first time since 2023; then the Bezos-Saverin consortium closed its Liverpool stake at a $7.45 billion valuation, Bob Iger and Josh Kushner\'s group bought the Lakers for a record $12.5 billion, Google turned five of Europe\'s biggest football clubs into a Gemini and Pixel fan-experience platform, and David Ellison threatened to move Paramount out of California over the stalled Warner Bros. Discovery merger; then the Padres sold for a record $3.9 billion, LIV Golf ended its 2026 season early amid an ownership transition, Liga MX floated expanding past 18 teams as foreign capital circled new franchise slots, PE newcomer BlackSun raised its first $1 billion sports fund, Prime Video locked up Mexico\'s national team for 38 matches while pledging $2 billion across Latin America through 2030, Authentic completed its Care Bears acquisition, TikTok agreed to pay $400 million to settle a DOJ child-privacy case, and California\'s attorney general canceled settlement talks over Paramount\'s $111 billion Warner Bros. Discovery deal; then DAZN acquired EverPass Media to expand into U.S. commercial venues, LIV Golf prepared a bankruptcy filing as its Saudi backing lapsed, Unrivaled\'s Series C nearly doubled the women\'s 3x3 league\'s valuation to $650 million, Authentic Brands Group bought majority control of Drake\'s OVO, and the U.S. summer box office closed in on an all-time record.',
    issues: [

      // WEEK 4
      {
        slug: 'week-4-august-2026',
        issueNumber: '4',
        weekLabel: 'Week 4',
        dateRange: 'August 24–31, 2026',
        publishedDate: '2026-08-31',
        issueTitle: 'Week 4 — August 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Week four of August: DAZN acquired EverPass Media to build out U.S. commercial-venue distribution as LIV Golf prepared to file for bankruptcy once its Saudi backing lapses, Unrivaled\'s oversubscribed Series C nearly doubled the women\'s 3x3 league\'s valuation to $650 million, and Authentic Brands Group bought majority control of Drake\'s OVO as the U.S. summer box office closed in on an all-time record.',
        shareText: 'DAZN buys EverPass Media, LIV Golf preps a bankruptcy filing, Unrivaled hits a $650M valuation, and Authentic buys into Drake\'s OVO as summer box office nears an all-time record — Week 4 August · Fillip.',
        coreSignal: 'This week showed capital moving in opposite directions inside the same industries. DAZN consolidated live-sports distribution by buying EverPass Media while LIV Golf edged toward bankruptcy as its Saudi backing lapsed, and Unrivaled nearly doubled its valuation in the same week traditional sponsors were rethinking what a sponsorship dollar even buys. In entertainment, IP kept flowing into bigger licensing machines — Drake\'s OVO into Authentic Brands, Pokémon\'s trading-card business into a new film — while theatrical box office quietly closed in on an all-time record.',
        ecosystemNews: [
          {
            headline: 'Tycoon Enterprises x CLOE Launch Olive Oyl Collection',
            body: 'Tycoon Enterprises teamed up with Mexican brand CLOE to launch a new product line featuring Olive Oyl, the classic Popeye character licensed through King Features (a Hearst unit). The collection spans bags, wallets, backpacks, luggage, cosmetic cases and diaper bags built around Olive Oyl\'s signature look — a fresh example of Tycoon\'s licensing pipeline putting nostalgic IP back into everyday retail across Mexico.',
            sourceName: 'LinkedIn',
            sourceUrl: 'https://www.linkedin.com/posts/tycoonenterprises-licensing-oliveoyl-ugcPost-7498428335400566784-q7VN/'
          },
          {
            headline: 'Triplemanía 34 Heads To Mexican Movie Theaters',
            body: 'AAA\'s Triplemanía 34 — now a two-night event for the first time, with one night at Las Vegas\'s MGM Grand — will also screen in Cinépolis theaters across Mexico on September 11 and 13. Both live venues have reportedly sold close to capacity, and the cinema broadcast gives fans a way in as tickets run out. Presale is live now through Cinépolis\'s official channels.',
            sourceName: 'Mediotiempo',
            sourceUrl: 'https://www.mediotiempo.com/lucha-libre/triplemania-34-se-podra-ver-en-cines-cuando-y-donde-adquirir-tus-boletos'
          },
          {
            headline: 'El Carnicero Debuts At AAA, Psycho Clown Answers The Call',
            body: 'El Carnicero made an explosive AAA debut at Ola de Calor, dominating Chris Carter and then fighting off Monster Clown and Dave the Clown before Psycho Clown showed up to confront him directly. The face-off escalated into a challenge: Psycho Clown wants Carnicero in a Street Fight at Triplemanía 34, adding a fresh grudge match to a card that already features title bouts and the Copa Bardahl.',
            sourceName: 'Fightful',
            sourceUrl: 'https://www.fightful.com/wrestling/el-carnicero-wins-debut-at-aaa-ola-de-calor-psycho-clown-issues-street-fight-challenge-for-triplemania-34/'
          }
        ],
        stories: [
          {
            order: 1,
            tag: 'Media Rights',
            section: 'sports',
            headline: 'DAZN Acquires EverPass Media To Expand Into US Venues',
            emailSummary: '<strong>DAZN</strong> agreed to acquire <strong>EverPass Media</strong>, the exclusive commercial distributor of NFL Sunday Ticket to bars, restaurants and other U.S. venues. As part of the deal, <strong>RedBird Capital Partners</strong>, <strong>32 Equity</strong> (the NFL\'s investment arm) and <strong>TKO Group Holdings</strong> will become minority shareholders in DAZN. EverPass will be rebranded as DAZN for Business, with CEO <strong>Alex Kaplan</strong> continuing to lead it. Financial terms were not disclosed.',
            whyItMatters: 'The deal hands DAZN a ready-made U.S. commercial distribution network and puts the NFL\'s own investment arm on its cap table, deepening DAZN\'s ties to American sports media.',
            signalText: 'DAZN agreed to acquire EverPass Media, the exclusive U.S. commercial distributor of NFL Sunday Ticket.',
            sourceName: 'Reuters',
            sourceUrl: 'https://www.reuters.com/legal/transactional/dazn-buy-everpass-media-expand-into-us-commercial-venues-2026-08-26/',
            publishedDate: '2026-08-26'
          },
          {
            order: 2,
            tag: 'Restructuring',
            section: 'sports',
            accentText: '$5B+',
            headline: 'LIV Golf Prepares Bankruptcy Filing As PIF Funding Lapses',
            emailSummary: '<strong>LIV Golf</strong> may file for bankruptcy protection as soon as the week of <strong>September 7</strong>, the Financial Times reported, as funding from Saudi Arabia\'s <strong>Public Investment Fund</strong> is set to expire. The league laid off most of its staff last week and has reportedly sent players owed guaranteed money past 2026 settlement offers worth only cents on the dollar. PIF has invested more than <strong>$5 billion</strong> in LIV Golf since its 2022 launch and is expected to provide a bankruptcy loan of under <strong>$100 million</strong> without committing further funding.',
            whyItMatters: 'A bankruptcy filing would mark the formal unwinding of the Saudi-backed challenge to the PGA Tour, four years after PIF\'s capital reshaped professional golf\'s economics.',
            signalText: 'LIV Golf may file for bankruptcy protection as early as the week of September 7.',
            sourceName: 'Reuters',
            sourceUrl: 'https://www.reuters.com/legal/litigation/liv-golf-prepares-bankruptcy-filing-september-ft-reports-2026-08-31/',
            publishedDate: '2026-08-31'
          },
          {
            order: 3,
            tag: 'Valuation',
            section: 'sports',
            accentText: '$650M',
            headline: 'Unrivaled Reaches $650 Million Valuation In Series C',
            emailSummary: '<strong>Unrivaled</strong>, the women\'s 3x3 basketball league, closed an oversubscribed <strong>Series C</strong> round led by <strong>Ten Pillars Sports Fund</strong>, valuing the league at <strong>$650 million</strong> ahead of its third season. Players hold nearly <strong>$200 million</strong> in combined equity, a 550% increase since the league launched in 2025. The round also drew <strong>Carmelo Anthony</strong>, <strong>Geno Auriemma</strong>, <strong>Alex Morgan</strong> and <strong>Ashton Kutcher</strong> as investors.',
            whyItMatters: 'The valuation nearly doubles Unrivaled\'s mark from a year ago, signaling investors see durable commercial upside in women\'s basketball beyond a single hit season.',
            signalText: 'Unrivaled\'s Series C round valued the women\'s 3x3 basketball league at $650 million.',
            sourceName: 'Just Women\'s Sports',
            sourceUrl: 'https://justwomenssports.com/reads/unrivaled-650m-valuation-series-c-funding/',
            publishedDate: '2026-08-27'
          },
          {
            order: 4,
            tag: 'Sponsorship',
            section: 'sports',
            accentText: '$2.04B',
            headline: 'US Open Sponsors Shift From Ads To Experiences',
            emailSummary: '<strong>US Open</strong> sponsors including <strong>Heineken</strong>, <strong>Evian</strong>, <strong>Lotte New York Palace</strong> and <strong>IBM</strong> are shifting spend from traditional endorsement deals toward immersive fan activations — pop-up hotel packages, block parties, AI-powered serve-speed booths — as the tournament posts a record <strong>$108 million</strong> prize pool and a new <strong>$2.04 billion</strong> ESPN broadcast deal. Tournament revenue now tops <strong>$500 million</strong>.',
            whyItMatters: 'Sponsors are betting that content and experience — not just athlete endorsement — is what converts into engagement, reshaping how brands value sports sponsorship dollars.',
            signalText: 'US Open sponsors are shifting spend from athlete endorsements to immersive fan experiences.',
            sourceName: 'Forbes',
            sourceUrl: 'https://www.forbes.com/sites/merlisalawrencecorbett/2026/08/29/us-open-sponsors-pivot-from-endorsement-deals-to-immersive-experiences/',
            publishedDate: '2026-08-29'
          },
          {
            order: 5,
            tag: 'Milestone',
            section: 'sports',
            accentText: '12 Wins',
            headline: 'Pato O\'Ward Sweeps Milwaukee, Becomes Top Mexican IndyCar Winner',
            emailSummary: '<strong>Pato O\'Ward</strong> swept both IndyCar races in Milwaukee on the same day — a feat unseen in the series for 45 years — winning the morning race and then the rescheduled race with a pass 19 laps from the finish. The 27-year-old <strong>Monterrey</strong> native now has <strong>12 career wins</strong>, surpassing <strong>Adrián Fernández\'s</strong> 11 to become the winningest Mexican driver in IndyCar history.',
            whyItMatters: 'The milestone cements O\'Ward as Mexican motorsport\'s biggest active commercial draw, reinforcing IndyCar\'s growing investment in the Mexican fan base and sponsorship market.',
            signalText: 'Pato O\'Ward won both IndyCar races in Milwaukee on the same day.',
            sourceName: 'Récord',
            sourceUrl: 'https://www.record.com.mx/historia/hazana-historica-pato-oward-barre-en-milwaukee-entra-al-olimpo-de-indycar-y-es-el-mexicano-mas-ganador-2026083102314461824',
            publishedDate: '2026-08-31'
          },
          {
            order: 6,
            tag: 'Brand IP',
            section: 'entertainment',
            headline: 'Authentic Brands Buys Majority Stake In Drake\'s OVO',
            emailSummary: '<strong>Authentic Brands Group</strong> acquired a majority stake in Drake\'s lifestyle brand <strong>October\'s Very Own (OVO)</strong>, with the rapper retaining a minority stake and creative input. Authentic is partnering with <strong>Vince Holding Corp.</strong> on OVO\'s design, product development and retail. Authentic — the second-largest licensor in the U.S. behind Disney — has also acquired <strong>Brooks Brothers</strong>, <strong>Champion</strong>, <strong>Sports Illustrated</strong> and <strong>Care Bears</strong>.',
            whyItMatters: 'The deal folds a musician-owned lifestyle brand into one of the industry\'s largest licensing platforms, a path Authentic has used to scale celebrity and heritage brands into global retail.',
            signalText: 'Authentic Brands Group acquired a majority stake in Drake\'s lifestyle brand OVO.',
            sourceName: 'The Hollywood Reporter',
            sourceUrl: 'https://www.hollywoodreporter.com/business/business-news/drake-sells-ovo-authentic-brands-group-1236683027/',
            publishedDate: '2026-08-27'
          },
          {
            order: 7,
            tag: 'Franchise IP',
            section: 'entertainment',
            accentText: '30 Years',
            headline: 'Pokémon\'s Trading Card Game Enters Film With \'Wild Card\'',
            emailSummary: '<strong>Pokémon</strong> announced <strong>\'Wild Card\'</strong>, a new theatrical movie built around a trading-card-game player character, set for worldwide release in <strong>2027</strong>. Unveiled at the closing ceremony of the <strong>2026 Pokémon World Championships</strong> in San Francisco, it\'s the franchise\'s first movie since 2020 and first theatrical release since 2018\'s \'The Power of Us.\' <strong>CloverWorks</strong> will produce, directed by <strong>Katsuhiko Kitada</strong> (\'The First Slam Dunk\'), as the franchise marks its <strong>30th anniversary</strong>.',
            whyItMatters: 'The film puts Pokémon\'s core trading-card-game business — not just its games or anime — at the center of a theatrical release, extending one of entertainment\'s largest licensed-IP franchises into a new commercial vehicle.',
            signalText: 'Pokémon announced a new theatrical movie, \'Wild Card,\' for worldwide release in 2027.',
            sourceName: 'Variety',
            sourceUrl: 'https://variety.com/2026/film/news/pokemon-wild-card-movie-release-date-teaser-1236847050/',
            publishedDate: '2026-08-30'
          },
          {
            order: 8,
            tag: 'Box Office',
            section: 'entertainment',
            accentText: '$4.6B',
            headline: 'US Summer Box Office Nears All-Time $4.8B Record',
            emailSummary: 'The U.S. summer domestic box office stood at <strong>$4.598 billion</strong> through August 30, within striking distance of the <strong>$4.756 billion</strong> all-time summer record set in 2013. The weekend alone brought in <strong>$100 million</strong>, up 46% year-over-year, led by <strong>Spider-Man: Brand New Day</strong> ($22.2 million) and Warner Bros. Animation\'s <strong>Coyote vs. Acme</strong>, which posted indie distributor Ketchup Entertainment\'s biggest opening ever at <strong>$15.4 million</strong>.',
            whyItMatters: 'A record summer would confirm theatrical moviegoing\'s recovery is durable rather than a single-tentpole blip, with 2026\'s full-year domestic box office already running well ahead of 2025.',
            signalText: 'The U.S. summer box office reached $4.598 billion, nearing the 2013 record of $4.756 billion.',
            sourceName: 'Deadline',
            sourceUrl: 'https://deadline.com/2026/08/box-office-summer-2026-near-record-1237062959/',
            publishedDate: '2026-08-30'
          },
          {
            order: 9,
            tag: 'IP Licensing',
            section: 'entertainment',
            headline: 'VIZ Media Licenses Classic Anime Catalog To Cineverse\'s RetroCrush',
            emailSummary: '<strong>VIZ Media</strong> licensed streaming rights to classic titles from its anime catalog — including <strong>Naruto</strong>, <strong>Bleach</strong>, <strong>Hunter x Hunter</strong>, <strong>Pretty Guardian Sailor Moon</strong>, and <strong>Hikaru no Go</strong> — to <strong>Cineverse\'s RetroCrush</strong>, marking RetroCrush\'s first acquisition of content from these franchises. The titles, timed to debut around Anime NYC, will stream on RetroCrush\'s app and its FAST/SVOD distribution across Prime Video Channels, Comcast, Roku and other platforms. Cineverse (Nasdaq: CNVS) said the deal builds out its Golden Age-focused anime vertical with VIZ\'s back catalog.',
            whyItMatters: 'The deal shows VIZ Media monetizing its legacy franchise catalog through smaller, genre-specific streamers rather than only its own or the majors\' platforms, extending its licensing footprint deeper into niche anime distribution.',
            signalText: 'VIZ Media licensed streaming rights to classic anime titles to Cineverse\'s RetroCrush.',
            sourceName: 'PR Newswire',
            sourceUrl: 'https://www.prnewswire.com/news-releases/cineverses-retrocrush-acquires-streaming-rights-to-classic-anime-series-and-films-from-viz-media-302862308.html',
            publishedDate: '2026-08-27'
          }
        ]
      },

      // WEEK 3
      {
        slug: 'week-3-august-2026',
        issueNumber: '3',
        weekLabel: 'Week 3',
        dateRange: 'August 17–24, 2026',
        publishedDate: '2026-08-24',
        issueTitle: 'Week 3 — August 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Week three of August: the Padres sold for a record $3.9 billion, LIV Golf ended its 2026 season early to rebuild under new ownership, a new PE firm called BlackSun raised its first $1 billion sports fund, and Prime Video locked up Mexico\'s national team while pledging $2 billion across Latin America through 2030.',
        shareText: 'The Padres sell for a record $3.9B, LIV Golf ends its season early to rebuild, BlackSun raises $1B for its first sports fund, and Prime Video locks up Mexico\'s national team while pledging $2B across Latin America — Week 3 August · Fillip.',
        coreSignal: 'Every story this week is a fight over who gets to own the future rights to something, not just who owns it today. The Padres sold for a record $3.9 billion on the strength of stadium and season-ticket economics rather than market size, BlackSun raised its first $1 billion by promising fans and tribal nations actual equity, and LIV Golf is trying to hand ownership to its own players. Even Authentic\'s Care Bears purchase and Paramount\'s stalled Warner deal are both bets that owning the underlying IP — a character, a studio\'s catalog — beats renting it.',
        latamAngle: 'This issue puts Amazon\'s Latin American bet next to Liga MX\'s own capital-raising ambitions. Prime Video locked up Mexico\'s national team for four years — 38 home matches starting September 26 — as one piece of a broader $2 billion investment across Mexico, Brazil, Argentina, Colombia and Chile through 2030. Liga MX, meanwhile, is entertaining its own capital opening: president Francisco González won\'t rule out expanding past 18 teams as foreign investment funds circle newly available franchise slots, valued at $200–250 million each, since the league suspended promotion and relegation. Global platforms are buying distribution rights to Mexican soccer while Mexican soccer itself opens the door to outside ownership.',
        ecosystemNews: [
          {
            headline: 'AAA Reveals Stacked \'Ola de Calor\' Card For August 30',
            body: 'AAA revealed the lineup for \'Ola de Calor\' on August 30 at Bert Ogden Arena in Edinburg, Texas — War Raiders defending the AAA Tag Team Championships against Los Americanos, a gauntlet match for a shot at Flammer\'s Reina de Reinas title, and a four-way for the AAA Latin American Championship. The card also sets up the Mysterio-Grande Americano contract signing ahead of TripleManía 34.',
            sourceName: 'Récord',
            sourceUrl: 'https://www.record.com.mx/historia/aaa-revela-la-cartelera-de-ola-de-calor-para-este-domingo-30-de-agosto-2026082320385733678'
          },
          {
            headline: 'Kings And Queens League México Launch New Copa Season',
            body: 'Kings League México kicks off a new Copa tournament on September 6, followed by Queens League México on September 13, with Club América returning as the format\'s first professional club affiliate. The relaunch opens a fresh chapter for both competitions since their 2024 debut in Mexico, building toward a new season of matches under the Copa format.',
            sourceName: 'Excélsior',
            sourceUrl: 'https://www.excelsior.com.mx/deportes/kings-y-queens-league-mexico-regresan-para-torneo-copa-con-reduccion-equipos'
          }
        ],
        stories: [
          {
            order: 1,
            tag: 'Ownership',
            section: 'sports',
            accentText: '$3.9B',
            headline: 'Padres Sold To Feliciano, Jones For Record $3.9B',
            emailSummary: 'MLB owners unanimously approved the sale of the <strong>San Diego Padres</strong> to private equity billionaire <strong>José E. Feliciano</strong> and his wife <strong>Kwanza Jones</strong> for <strong>$3.9 billion</strong>, breaking the prior MLB record of $2.42 billion set by Steve Cohen\'s 2020 purchase of the Mets. Feliciano and Jones will own a reported 40% of the club, with Feliciano serving as control owner. The pair beat finalists including Dan Friedkin, Joe Lacob, and Tom Gores in a process that drew at least three bids of $3.5 billion or more.',
            whyItMatters: 'The price shatters MLB\'s sale record despite San Diego ranking outside the 15 largest U.S. metro areas, showing team economics — not market size — now drive valuations.',
            signalText: 'MLB owners approved the $3.9 billion sale of the San Diego Padres.',
            sourceName: 'Sportico',
            sourceUrl: 'https://www.sportico.com/business/team-sales/2026/san-diego-padres-sale-feliciano-jones-1234942104/',
            publishedDate: '2026-08-17'
          },
          {
            order: 2,
            tag: 'Restructuring',
            section: 'sports',
            accentText: '£3.7B',
            headline: 'LIV Golf Ends Season Early To Rebuild For 2027',
            emailSummary: '<strong>LIV Golf</strong> cancelled its Team Championships in Michigan and confirmed this week\'s Indianapolis event will close out the 2026 season, saying it needs to focus on "building its next chapter." Since launching in 2022, Saudi Arabia\'s <strong>Public Investment Fund</strong> spent <strong>£3.7 billion</strong> on the league before withdrawing its backing in April; CEO <strong>Scott O\'Neil</strong> said new investors have been secured and a transaction is expected to close in September. Three-time individual champion <strong>Jon Rahm</strong> is reportedly expected to leave despite playing in the Indianapolis finale.',
            whyItMatters: 'The early end formalizes LIV\'s shift away from Saudi ownership toward a player-equity model, with retaining stars like Rahm now the real test of whether the new structure holds.',
            signalText: 'LIV Golf cancelled its Michigan season finale and ended the 2026 season early.',
            sourceName: 'BBC Sport',
            sourceUrl: 'https://www.bbc.com/sport/golf/articles/c7vg4rn7v6ro',
            publishedDate: '2026-08-17'
          },
          {
            order: 3,
            tag: 'Expansion',
            section: 'sports',
            accentText: '20 Teams',
            headline: 'Liga MX Doesn\'t Rule Out Expanding To 20+ Teams',
            emailSummary: '<strong>Liga MX</strong> president <strong>Francisco González</strong> said the league is not ruling out expanding from its current <strong>18 teams</strong> to <strong>20 or more</strong>, with 20 seen as the ideal number for scheduling. The comments come as foreign investment funds show growing interest in acquiring franchises since Liga MX split from the Mexican Football Federation and suspended promotion and relegation. Current Liga MX clubs are valued between <strong>$200 million and $250 million</strong>.',
            whyItMatters: 'Expansion talk paired with the promotion/relegation suspension signals Liga MX is positioning itself to sell new franchise slots to outside capital rather than open spots through sporting results.',
            signalText: 'Liga MX said it is not ruling out expanding from 18 to 20 or more teams.',
            sourceName: 'Récord',
            sourceUrl: 'https://www.record.com.mx/historia/liga-mx-no-descarta-incremento-a-20-franquicias-o-mas-2026082023083226053',
            publishedDate: '2026-08-20'
          },
          {
            order: 4,
            tag: 'Funding',
            section: 'sports',
            accentText: '$1B Raised',
            headline: 'New PE Firm BlackSun Raises $1B For Sports Fund',
            emailSummary: 'Newly launched <strong>BlackSun Private Equity</strong> has raised <strong>$1 billion</strong> toward its first fund, targeting <strong>$7 billion</strong> for investments in professional sports and franchise ownership, with Dubai-based <strong>Greenstone Equity Partners</strong> as placement agent. Founded by <strong>Atonn Muhammad</strong> and investment banker <strong>Nery Gomez</strong>, the firm\'s early moves include forming a group to bid for the <strong>Seattle SuperSonics</strong>\' return to the NBA and launching a new equity-owned <strong>World American Football League</strong>. Athletes <strong>Jason Kidd</strong>, Roy Jones Jr., and Lawrence Taylor are attached as investors.',
            whyItMatters: 'A fund built around fan and community equity stakes — not just institutional capital — adds a new ownership model to the wave of PE money entering pro sports.',
            signalText: 'BlackSun Private Equity raised $1 billion toward a $7 billion sports and media fund.',
            sourceName: 'Deadline',
            sourceUrl: 'https://deadline.com/2026/08/private-equity-firm-blacksun-sports-media-fund-1237047176/',
            publishedDate: '2026-08-21'
          },
          {
            order: 5,
            tag: 'Media Rights',
            section: 'sports',
            accentText: '5 Years',
            headline: 'Indiana Pacers Sign 5-Year DAZN Streaming Deal',
            emailSummary: 'The <strong>Indiana Pacers</strong> signed a five-year streaming partnership making <strong>DAZN</strong> the team\'s new home, with 22 regular-season and 4 preseason games streamed free in year one across Indiana, Kentucky, Iowa, Illinois and Missouri. The deal reflects a market where cable TV access has fallen from <strong>88% in 2010 to roughly 30%</strong> today, according to team president <strong>Mel Raines</strong>. DAZN, which counts <strong>300 million</strong> global users, will also sell an Early Bird Season Pass for $59.99.',
            whyItMatters: 'A legacy NBA franchise moving its local broadcast to a global streaming platform shows regional sports networks losing ground even in mid-size media markets.',
            signalText: 'The Indiana Pacers signed a five-year streaming deal with DAZN for local game broadcasts.',
            sourceName: 'Forbes',
            sourceUrl: 'https://www.forbes.com/sites/tonyeast/2026/08/20/indiana-pacers-partner-with-dazn-as-new-streaming-home-for-games/',
            publishedDate: '2026-08-20'
          },
          {
            order: 6,
            tag: 'Media Rights',
            section: 'sports',
            accentText: '38 Matches',
            headline: 'Prime Video Signs Mexico National Team For 38 Matches',
            emailSummary: '<strong>Prime Video</strong> becomes the new streaming home for Mexico\'s national soccer team, agreeing to broadcast <strong>38 home matches</strong> over a <strong>four-year deal</strong> covering friendlies, CONCACAF competitions and 2030 World Cup qualifying — though not the World Cup final tournament itself. Coverage begins <strong>September 26, 2026</strong> against Colombia. <strong>Gustavo Coelho</strong>, Prime Video\'s head of sports for Latin America, said the strategy goes "beyond acquiring rights" to improving production quality and fan access.',
            whyItMatters: 'Locking up Mexico\'s marquee national team for four years builds Prime Video\'s live-sports footprint in one of the world\'s most valuable soccer fanbases ahead of the 2030 World Cup cycle.',
            signalText: 'Prime Video signed a four-year deal for 38 home matches of Mexico\'s national soccer team.',
            sourceName: 'Récord',
            sourceUrl: 'https://www.record.com.mx/historia/seleccion-mexicana-llega-a-prime-video-transmitiran-38-partidos-del-tri-rumbo-al-mundial-2030-2026082020275559000',
            publishedDate: '2026-08-20'
          },
          {
            order: 7,
            tag: 'IP Licensing',
            section: 'entertainment',
            accentText: '40+ Years',
            headline: 'Authentic Completes Care Bears Acquisition, Adds New Vertical',
            emailSummary: '<strong>Authentic Brands Group</strong> completed its acquisition of <strong>Care Bears</strong>, establishing character IP as a new standalone vertical within its global platform. <strong>Simon Philips</strong> will lead the business as Executive Vice President of Character Brands, backed by a senior team spanning brand management, retail development and entertainment. CEO <strong>Corey Salter</strong> said Care Bears brings "more than four decades of emotional connection" and global recognition to build on.',
            whyItMatters: 'Carving out a dedicated Character Brands division shows Authentic treating character IP as its own asset class alongside its existing fashion and celebrity licensing business.',
            signalText: 'Authentic Brands Group completed its acquisition of Care Bears.',
            sourceName: 'Brands Untapped',
            sourceUrl: 'https://www.brandsuntapped.com/authentic-completes-care-bears-acquisition-and-details-new-character-vertical/',
            publishedDate: '2026-08-19'
          },
          {
            order: 8,
            tag: 'Streaming Investment',
            section: 'entertainment',
            accentText: '$2B',
            headline: 'Prime Video To Invest $2B In Latin America By 2030',
            emailSummary: '<strong>Prime Video</strong> announced plans to invest more than <strong>$2 billion</strong> in Latin America between 2027 and 2030, spanning original programming, licensed content and live sports rights across <strong>Mexico, Brazil, Argentina, Colombia and Chile</strong>. The streamer aims to double its number of local originals versus 2026, unveiling <strong>25 new titles</strong> for 2027 at a Mexico City showcase. VP of international <strong>Kelly Day</strong> called it "an investment in the entire region, across every way fans engage with Prime Video."',
            whyItMatters: 'A multiyear, multi-country commitment of this size signals Amazon is betting on Latin America as a primary growth market for original content, not just a licensing outlet.',
            signalText: 'Prime Video will invest more than $2 billion in Latin American content through 2030.',
            sourceName: 'Deadline',
            sourceUrl: 'https://deadline.com/2026/08/prime-video-2-billion-latin-america-1237047327/',
            publishedDate: '2026-08-21'
          },
          {
            order: 9,
            tag: 'Regulatory',
            section: 'entertainment',
            accentText: '$400M',
            headline: 'TikTok To Pay $400M In DOJ Child-Privacy Settlement',
            emailSummary: 'The <strong>Department of Justice</strong> secured a <strong>$400 million</strong> settlement with <strong>TikTok</strong> and <strong>ByteDance</strong> resolving a 2024 complaint alleging violations of the Children\'s Online Privacy Protection Act, one of the largest COPPA recoveries ever. TikTok has already changed its ownership, management and compliance practices to strengthen safeguards for younger users since the complaint was filed. Associate Attorney General <strong>Stanley E. Woodward Jr.</strong> called the deal "a major victory for American children and parents."',
            whyItMatters: 'The size of the settlement sets a new benchmark for how much regulators can extract from platforms over children\'s data, raising the compliance cost for any app with a young user base.',
            signalText: 'TikTok and ByteDance agreed to pay $400 million to settle a DOJ children\'s-privacy lawsuit.',
            sourceName: 'Deadline',
            sourceUrl: 'https://deadline.com/2026/08/tiktok-400m-justice-department-settlement-childrens-privacy-1237047976/',
            publishedDate: '2026-08-21'
          },
          {
            order: 10,
            tag: 'Litigation',
            section: 'entertainment',
            accentText: '$111B Deal',
            headline: 'California AG Cancels Paramount Settlement Talks Over $111B Deal',
            emailSummary: 'California Attorney General <strong>Rob Bonta</strong> canceled planned settlement talks with <strong>Paramount</strong> over its <strong>$111 billion</strong> proposed acquisition of <strong>Warner Bros. Discovery</strong>, accusing the company of leaking and misrepresenting an earlier meeting. Bonta leads a coalition of <strong>12 states</strong> suing to block the merger; Paramount had separately asked a court to order the states to post a <strong>$1.9 billion</strong> bond. The antitrust trial remains scheduled for March 2027.',
            whyItMatters: 'A canceled meeting removes the clearest path toward resolving the merger outside of court, extending the uncertainty that\'s already costing Paramount roughly $7 million a day in fees to WBD shareholders.',
            signalText: 'California\'s attorney general canceled settlement talks with Paramount over its Warner Bros. Discovery merger.',
            sourceName: 'Variety',
            sourceUrl: 'https://variety.com/2026/film/global/california-ag-bonta-cancels-paramount-settlement-talks-1236841379/',
            publishedDate: '2026-08-24'
          }
        ]
      },

      // WEEK 2
      {
        slug: 'week-2-august-2026',
        issueNumber: '2',
        weekLabel: 'Week 2',
        dateRange: 'August 10–17, 2026',
        publishedDate: '2026-08-17',
        issueTitle: 'Week 2 — August 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Week two of August: Bob Iger and Josh Kushner\'s group bought the Lakers for a record $12.5 billion, a Bezos-backed consortium closed its $7.45 billion Liverpool stake, Google turned five of Europe\'s biggest football clubs into an AI and smartphone platform for Gemini and Pixel, and Hollywood fought three separate battles over confidential data, state jurisdiction, and AI training rights.',
        shareText: 'The Lakers sell for a record $12.5B, Bezos closes his $7.45B Liverpool stake, Google turns Gemini into your football sidekick, and Ellison threatens to walk Paramount out of California — Week 2 August · Fillip.',
        coreSignal: 'This week\'s stories share a throughline: fights over who controls the information underneath an asset, not just the asset itself. Bezos- and Kushner-linked money bought into two of sports\' most storied franchises, while Panini, David Ellison, and Hollywood\'s own trade body each fought to control confidential licensing data, legal jurisdiction, and AI training rights. Even Google\'s football deal is really a bid to own the fan-data layer, not just the sponsorship board.',
        ecosystemNews: [
          {
            headline: 'El Grande Americano Greets Santos Fans Before Chivas Clash',
            body: 'Ahead of Santos Laguna\'s Liga MX match against Chivas, AAA star El Grande Americano appeared in Torreón to greet Santos supporters, captured in a video of the wrestler mingling with fans before kickoff. The moment adds to his growing crossover presence ahead of his Megacampeonato defense at TripleManía 34 in September.',
            sourceName: 'TUDN',
            sourceUrl: 'https://www.tudn.com/futbol/liga-mx/asi-reciben-los-aficionados-de-santos-al-grande-americano-previo-al-duelo-con-chivas-video'
          },
          {
            headline: 'TripleManía 34\'s First Match Confirmed: Americano vs. Mysterio',
            body: 'AAA confirmed the first official match for TripleManía 34: El Grande Americano defends the Megacampeonato against reigning champion Dominik Mysterio on Night 2, September 13 at Estadio Ciudad de México. Americano earned his shot by winning the Rey de Reyes tournament, with the rivalry escalating since Verano de Escándalo.',
            sourceName: 'Récord',
            sourceUrl: 'https://www.record.com.mx/historia/1a-lucha-de-triplemania-34-el-grande-americano-vs-dominik-mysterio-por-el-megacampeonato-aaa-2026081603414559356'
          }
        ],
        stories: [
          {
            order: 1,
            tag: 'Ownership',
            section: 'sports',
            accentText: '$12.5B',
            headline: 'Lakers Sold To Bob Iger, Josh Kushner Group For $12.5B',
            emailSummary: 'An ownership group led by <strong>Josh Kushner</strong> and <strong>Bob Iger</strong> is buying the <strong>Los Angeles Lakers</strong> for a <strong>$12.5 billion</strong> price tag, according to two people familiar with the deal. The team was previously sold to <strong>Mark Walter</strong> in October at a valuation of about $10 billion. Walter is now under investigation by the U.S. Attorney\'s Office in Manhattan and the SEC over insurance-fraud allegations.',
            whyItMatters: 'The sale sets a new record valuation for an NBA franchise and hands control of one of the league\'s most storied teams to a venture-capital and media-executive duo rather than a traditional sports owner.',
            signalText: 'Bob Iger and Josh Kushner\'s group is buying the Los Angeles Lakers for $12.5 billion.',
            sourceName: 'NBC News',
            sourceUrl: 'https://www.nbcnews.com/sports/nba/los-angeles-lakers-sold-bob-iger-josh-kushner-12-billion-rcna592121',
            publishedDate: '2026-08-12'
          },
          {
            order: 2,
            tag: 'Ownership',
            section: 'sports',
            accentText: '$7.45B',
            headline: 'Bezos-Backed Consortium Buys 30% Stake In Liverpool',
            emailSummary: 'A consortium led by <strong>Amit Bhatia</strong>\'s 1892 Holdings — including Jeff Bezos\'s K5 Sports fund and Eduardo Saverin\'s EE Capital — bought a <strong>30%</strong> stake in <strong>Liverpool FC</strong>, valuing the club at <strong>£5.5 billion ($7.45 billion)</strong>. Seller <strong>Fenway Sports Group</strong> retains majority control. Bhatia becomes vice chairman; Bezos will not sit on the board and is represented by Bryan Baum.',
            whyItMatters: 'The deal brings two of the world\'s wealthiest tech and finance figures into direct Premier League ownership, more than doubling FSG\'s original £300 million purchase price from fifteen years ago.',
            signalText: 'A Bezos- and Saverin-backed consortium bought a 30% stake in Liverpool FC for $7.45 billion.',
            sourceName: 'ESPN',
            sourceUrl: 'https://www.espn.com/soccer/story/_/id/49610494/liverpool-owners-fsg-sell-stake-consortium-jeff-bezos-amit-bhatia',
            publishedDate: '2026-08-14'
          },
          {
            order: 3,
            tag: 'Litigation',
            section: 'sports',
            headline: 'Panini Adds New Confidential-Data Claims To Fanatics Suit',
            emailSummary: '<strong>Panini</strong> filed new claims in its ongoing antitrust lawsuit against <strong>Fanatics</strong>, alleging Fanatics misused confidential licensing details — including royalty rates and minimum guarantee schedules — to win exclusive NBA, NFL, NBPA and NFLPA trading-card deals. Panini also alleges <strong>OneTeam Partners</strong> conspired with Fanatics to monopolize the market. A magistrate judge recently lifted the sealing order on these allegations.',
            whyItMatters: 'The claims escalate a three-year fight over who controls exclusive sports trading-card licensing, one of the most valuable rights categories in the collectibles market.',
            signalText: 'Panini alleges Fanatics misused confidential licensing data to win exclusive NBA and NFL card deals.',
            sourceName: 'Front Office Sports',
            sourceUrl: 'https://frontofficesports.com/panini-fanatics-allegations-lawsuit-confidential/',
            publishedDate: '2026-08-14'
          },
          {
            order: 4,
            tag: 'Media Rights',
            section: 'sports',
            accentText: '86M+ Followers',
            headline: 'KSI\'s Club Signs New Distribution Deal With DAZN, YouTube',
            emailSummary: '<strong>Dagenham & Redbridge</strong>, the National League South club where <strong>KSI</strong> is a shareholder and strategic partner, signed a new distribution partnership with <strong>DAZN</strong> to livestream select fixtures on YouTube throughout the 2026-27 season. The deal adds behind-the-scenes access, special guests, and new production formats to selected matches. KSI has more than 86 million combined followers across platforms.',
            whyItMatters: 'A creator with tens of millions of followers steering broadcast strategy at a fifth-tier English club shows creator-led distribution reaching deep into football\'s lower divisions.',
            signalText: 'Dagenham & Redbridge signed a DAZN-backed YouTube livestreaming deal for the 2026-27 season.',
            sourceName: 'ESPN',
            sourceUrl: 'https://www.espn.com/soccer/story/_/id/49608013/ksi-livestream-dagenham-redbridge-fixtures-new-distribution-partnership',
            publishedDate: '2026-08-14'
          },
          {
            order: 5,
            tag: 'Sponsorship',
            section: 'sports',
            accentText: '5 Clubs',
            headline: 'Google Becomes Official AI Partner Of Five Top Clubs',
            emailSummary: '<strong>Google</strong> announced long-term partnerships making <strong>Gemini</strong> and <strong>Pixel</strong> the official consumer-AI and smartphone partners of <strong>Arsenal, Barcelona, Bayern Munich, Liverpool</strong> and <strong>Paris Saint-Germain</strong>. Gemini will act as a personal AI assistant for fans — analyzing formation changes, surfacing head-to-head stats, and settling post-match debates — while Pixel devices capture behind-the-scenes content. Google said the partnerships will also amplify coverage of each club\'s women\'s team.',
            whyItMatters: 'Google is using top European football clubs as a distribution channel to embed Gemini and Pixel into fans\' daily habits, while using the deal to address the visibility gap in women\'s football.',
            signalText: 'Google made Gemini and Pixel the official AI and smartphone partners of five top football clubs.',
            sourceName: 'The Economic Times',
            sourceUrl: 'https://economictimes.indiatimes.com/news/international/global-trends/google-partners-with-arsenal-barcelona-bayern-liverpool-and-psg-for-ai-powered-fan-experiences/articleshow/133291279.cms',
            publishedDate: '2026-08-17'
          },
          {
            order: 6,
            tag: 'IP Licensing',
            section: 'entertainment',
            accentText: '600M+ Sold',
            headline: 'Squishmallows Movie Heads To Amazon MGM With Jazwares',
            emailSummary: '<strong>Amazon MGM</strong> is developing a tentpole family film based on <strong>Squishmallows</strong>, licensing the toy line and co-producing with creator <strong>Jazwares</strong> alongside producer <strong>Beau Flynn</strong> ("Moana," "Jungle Cruise"). It is not yet known whether the film will be animated, live-action, or a hybrid. Squishmallows has sold more than <strong>600 million</strong> units across 60 countries since launching in 2017.',
            whyItMatters: 'A billion-dollar toy line with no prior screen adaptation getting a major-studio tentpole treatment shows studios still mining consumer-product IP for original franchises.',
            signalText: 'Amazon MGM is developing a feature film based on the Squishmallows toy line.',
            sourceName: 'Variety',
            sourceUrl: 'https://variety.com/2026/film/news/squishmallows-movie-amazon-mgm-beau-flynn-1236834782/',
            publishedDate: '2026-08-14'
          },
          {
            order: 7,
            tag: 'Litigation',
            section: 'entertainment',
            accentText: '$1.2B',
            headline: 'Ellison Threatens To Move Paramount Out Of California',
            emailSummary: '<strong>David Ellison</strong> told Paramount\'s senior executive team he will begin relocating the studio out of California on <strong>Oct. 1</strong> if state attorney general <strong>Rob Bonta</strong> won\'t negotiate a settlement in the states\' antitrust suit against the Paramount-Warner Bros. Discovery merger by then. Bonta called the threat "an attempt to blackmail the state." Paramount starts accruing $7 million a day in fees to WBD shareholders on Oct. 1 — roughly <strong>$1.2 billion</strong> by the trial\'s scheduled March 2027 conclusion.',
            whyItMatters: 'A studio threatening to leave its home state over an unresolved antitrust case shows how much leverage Paramount believes it has, and how costly the merger\'s limbo has already become.',
            signalText: 'David Ellison threatened to move Paramount out of California starting October 1.',
            sourceName: 'Variety',
            sourceUrl: 'https://variety.com/2026/film/news/david-ellison-move-paramount-out-of-california-states-antitrust-lawsuit-1236831936/',
            publishedDate: '2026-08-11'
          },
          {
            order: 8,
            tag: 'AI · IP',
            section: 'entertainment',
            headline: 'MPA Strikes IP-Protection Deal With ByteDance Over AI',
            emailSummary: 'The <strong>Motion Picture Association</strong> and <strong>ByteDance</strong> signed a memorandum of understanding to build intellectual-property protections into ByteDance\'s <strong>Seedance</strong> and <strong>Seedream</strong> AI video and image generators. The deal follows a February cease-and-desist letter the MPA sent after Seedance 2.0 let users generate videos of actors including Brad Pitt and Tom Cruise. The protections are already reflected in last month\'s Seedance 2.5 and Seedream 5.0 Pro releases.',
            whyItMatters: 'One of the industry\'s most vocal AI critics reached a negotiated framework instead of pursuing litigation, setting a template Hollywood may use with other AI model makers.',
            signalText: 'The Motion Picture Association signed an IP-protection agreement with ByteDance covering its Seedance AI models.',
            sourceName: 'Variety',
            sourceUrl: 'https://variety.com/2026/biz/news/motion-picture-association-deal-bytedance-ip-ai-seedance-1236836240/',
            publishedDate: '2026-08-17'
          }
        ]
      },

      // WEEK 1
      {
        slug: 'week-1-august-2026',
        issueNumber: '1',
        weekLabel: 'Week 1',
        dateRange: 'August 2–9, 2026',
        publishedDate: '2026-08-09',
        issueTitle: 'Week 1 — August 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Week one of August: a tequila magnate bought into LAFC while Mexico\'s own Fox Sports collapsed under debt, Jeff Bezos and Eduardo Saverin closed in on a $6 billion stake in Liverpool, LIV Golf replaced its Saudi backer, and MLB\'s players and owners dug in over a hard salary cap that could cost part of the 2027 season.',
        shareText: 'LAFC\'s new tequila owner, Bezos and Saverin circling a $6B stake in Liverpool, LIV Golf\'s mystery investor, and the MLB fight that could cost a season — Week 1 August · Fillip.',
        coreSignal: 'The pattern this week isn\'t which team or league changes hands — it\'s who\'s doing the buying and who\'s stuck footing the bill. Tequila capital takes an ownership stake in LAFC, Amazon and Facebook wealth circle Liverpool, and LIV Golf trades Saudi backing for an unnamed replacement, while Paramount racks up $7 million a day waiting on its own merger and MLB\'s players and owners can\'t agree on how to split the sport\'s money. Capital is moving into sports and media ownership faster than the labor and governance structures built to absorb it.',
        latamAngle: 'This week captures Mexican capital\'s split personality in sports business. Becle president Juan Domingo Beckmann converted a tequila sponsorship into a direct 6% ownership stake in LAFC, at a valuation that puts the club above $1.25 billion — Mexican consumer capital buying into US sports ownership. At the same time, Mexico\'s own flagship sports broadcaster, Fox Sports México, is unwinding: exiting izzi and Sky on August 30 after losing NFL, Premier League, and Concacaf rights amid a cash crunch and a licensing dispute with its own former parent, Fox Corporation. Mexican money is expanding into foreign franchises even as the country\'s home-grown sports-media infrastructure collapses under debt.',
        ecosystemNews: [
          {
            headline: 'Damián 666 Joins Los Perros del Mal\'s New Generation',
            body: 'During AAA\'s Verano de Escándalo 2026, lucha libre veteran Damián 666 officially joined the revitalized Los Perros del Mal faction at Daga\'s invitation. Damián 666 — real name José Luis Carrera Gómez, a Tijuana-born wrestler active since the 1980s and a founding member of La Familia de Tijuana — received the group\'s jersey and raised its signature chain in tribute to founder Hijo del Perro Aguayo. It\'s a legacy handoff for one of AAA\'s most storied factions.',
            sourceName: 'Récord',
            sourceUrl: 'https://www.record.com.mx/historia/los-perros-del-mal-siguen-creciendo-damian-666-se-une-a-la-nueva-generacion-2026080904564728225'
          }
        ],
        stories: [
          {
            order: 1,
            tag: 'Media Rights',
            section: 'sports',
            accentText: '380 Matches',
            headline: 'DAZN Extends Exclusive Premier League Rights In Iberia Through 2031',
            emailSummary: '<strong>DAZN</strong> extended its exclusive broadcast agreement for <strong>Premier League</strong> coverage in Spain and Portugal through the 2030-31 season. The three-year renewal covers all 380 live matches annually plus FA Cup highlights. DAZN now holds rights to all five major European leagues in Spain.',
            whyItMatters: 'The renewal locks in over a decade of Premier League distribution in one of Europe\'s largest football markets, consolidating DAZN\'s grip on Spanish and Portuguese sports streaming.',
            signalText: 'DAZN renewed its exclusive Premier League broadcast rights in Spain and Portugal through 2031.',
            sourceName: 'Sportcal',
            sourceUrl: 'https://www.sportcal.com/media/dazn-renews-exclusive-premier-league-rights-in-iberia-through-2031/',
            publishedDate: '2026-08-05'
          },
          {
            order: 2,
            tag: 'Ownership',
            section: 'sports',
            accentText: '$1.25B',
            headline: 'Tequila Magnate Buys 6% Stake In LAFC',
            emailSummary: '<strong>Juan Domingo Beckmann Legorreta</strong>, president of tequila giant Becle, acquired a <strong>6% stake</strong> in <strong>LAFC</strong> in a deal that valued the club at <strong>$1.25 billion</strong>. Beckmann joins the board alongside co-investors James Cha and Carlos Vela, while Joe Tsai and Mike Mahan divested their stakes. Becle has sponsored LAFC through its 1800 tequila brand since 2021.',
            whyItMatters: 'The deal converts a sponsorship relationship into direct ownership, showing how Mexican consumer-goods capital is moving from brand deals into equity stakes in US sports franchises.',
            signalText: 'Becle\'s president bought a 6% stake in LAFC in a deal valuing the club at $1.25 billion.',
            sourceName: 'Playbook',
            sourceUrl: 'https://www.playbook.la/articulo?id=el-dueno-de-jose-cuervo-entra-al-lafc-en-una-operacion-que-valuo-al-club-en-us-1-250-millones',
            publishedDate: '2026-08-05'
          },
          {
            order: 3,
            tag: 'Funding',
            section: 'sports',
            accentText: '$5B+',
            headline: 'LIV Golf Secures Unnamed Lead Investor For 2027',
            emailSummary: '<strong>LIV Golf</strong> signed a board-approved agreement with an unnamed lead investor to fund the tour from 2027 onward, replacing Saudi Arabia\'s Public Investment Fund, which is ending more than <strong>$5 billion</strong> in backing after this season. The tour will shrink to 10 events in 2027 and make its players majority equity holders, a first for a major global sports league.',
            whyItMatters: 'The exit of Saudi backing forced LIV to find fresh capital just to survive past 2026, and handing players majority equity sets a new ownership template other leagues may watch.',
            signalText: 'LIV Golf signed a new lead investor to replace Saudi Arabia\'s PIF funding starting in 2027.',
            sourceName: 'BBC Sport',
            sourceUrl: 'https://www.bbc.com/sport/golf/articles/c1e14g1d192o',
            publishedDate: '2026-08-05'
          },
          {
            order: 4,
            tag: 'Ownership',
            section: 'sports',
            accentText: '$6B',
            headline: 'Bezos, Saverin Set To Buy 30% Stake In Liverpool',
            emailSummary: 'A consortium led by <strong>Amit Bhatia</strong>, including Amazon founder <strong>Jeff Bezos</strong> and Facebook co-founder <strong>Eduardo Saverin</strong>, is close to buying a <strong>30% stake</strong> in <strong>Liverpool FC</strong> in a deal valuing the club at <strong>$6 billion</strong>. Current owner Fenway Sports Group is expected to announce the deal within days. It would mark Bezos\'s first major move into sports team ownership.',
            whyItMatters: 'A $6 billion valuation would rank among the largest transactions in football history and signals tech wealth continuing to flow into Premier League ownership.',
            signalText: 'A consortium including Jeff Bezos and Eduardo Saverin is buying a 30% stake in Liverpool FC.',
            sourceName: 'Deadline',
            sourceUrl: 'https://deadline.com/2026/08/liverpool-fc-deal-close-jeff-bezos-eduardo-saverin-1237030021/',
            publishedDate: '2026-08-10'
          },
          {
            order: 5,
            tag: 'Labor',
            section: 'sports',
            accentText: '$245.3M',
            headline: 'MLB Salary-Cap Fight Threatens Full 2027 Season',
            emailSummary: '<strong>MLB</strong> has proposed a <strong>$245.3 million</strong> salary cap and a $171.2 million payroll floor for 2027, a structure the players\' union has rejected outright. The current CBA expires December 1, 2026, and a lockout is widely expected without a new deal, with growing doubt the league can complete a full 162-game season. Under MLB\'s own proposal, the Phillies would be among eight teams forced to cut payroll.',
            whyItMatters: 'A hard cap would be MLB\'s first attempt at one since the dispute that triggered the 1994 strike, and it would fundamentally reshape how league revenue is split between owners and players.',
            signalText: 'MLB proposed a $245.3 million salary cap for the 2027 season, and the players\' union rejected it.',
            sourceName: 'Philadelphia Baseball Review',
            sourceUrl: 'https://www.philadelphiabaseballreview.com/2026/08/major-league-baseball-labor-dispute-update-lockout-owners-2027-schedule.html',
            publishedDate: '2026-08-06'
          },
          {
            order: 6,
            tag: 'Contracts',
            section: 'sports',
            headline: 'Isaac Del Toro Extends With UAE Team Emirates Through 2031',
            emailSummary: 'Mexican cyclist <strong>Isaac del Toro</strong>, 22, signed a contract extension with <strong>UAE Team Emirates-XRG</strong> through the 2031 season. The renewal follows a breakout 2026 in which del Toro finished third overall at the Tour de France, won a stage, and took the white jersey, plus stage-race wins at the UAE Tour, Tirreno-Adriatico, and Tour Auvergne-Rhône-Alpes.',
            whyItMatters: 'The extension locks in one of cycling\'s most promising young climbers through his expected prime years, anchoring a top European team\'s long-term plans around a Mexican rider.',
            signalText: 'Isaac del Toro signed a contract extension with UAE Team Emirates through 2031.',
            sourceName: 'UAE Team Emirates',
            sourceUrl: 'https://www.uaeteamemirates.com/isaac-del-toro-commits-future-uae-team-emirates-xrg-2031/',
            publishedDate: '2026-08-06'
          },
          {
            order: 7,
            tag: 'Media Rights',
            section: 'entertainment',
            accentText: '4 Channels',
            headline: 'Fox Sports México To Exit Izzi And Sky Amid Crisis',
            emailSummary: '<strong>Fox Sports México</strong>, operated by Grupo Lauman, will exit pay-TV providers izzi and Sky on <strong>August 30, 2026</strong>, pulling four channels after Megacable had already dropped the service in February. The broadcaster has lost NFL, Premier League, FA Cup, Concacaf Champions Cup, and Formula 1 rights amid a cash crunch, and remains locked in a licensing dispute with Fox Corporation over the brand\'s use through November 2026.',
            whyItMatters: 'One of Mexico\'s flagship sports broadcasters is unwinding its distribution and rights portfolio in real time, opening the door for Fox Corporation\'s competing channel to absorb its audience and rights.',
            signalText: 'Fox Sports México is exiting two major Mexican pay-TV platforms on August 30, 2026.',
            sourceName: 'El Imparcial',
            sourceUrl: 'https://www.elimparcial.com/deporte/2026/08/05/fox-sports-mexico-saldra-de-izzi-y-sky-donde-podra-verse-el-canal-de-grupo-lauman-y-por-que-atraviesa-una-crisis/',
            publishedDate: '2026-08-04'
          },
          {
            order: 8,
            tag: 'Box Office',
            section: 'entertainment',
            accentText: '$1.67B',
            headline: 'Spider-Man: Brand New Day Becomes 2nd-Fastest To $1B Overseas',
            emailSummary: '<strong>\'Spider-Man: Brand New Day\'</strong> has crossed <strong>$1 billion</strong> internationally in 12 days, the second-fastest film ever to do so behind only 2019\'s Avengers: Endgame. The film has grossed <strong>$1.67 billion</strong> worldwide — $1.01 billion international and $655 million domestic — and is now the 12th-highest-grossing release of all time.',
            whyItMatters: 'The pace confirms Marvel\'s Spider-Man franchise remains one of the few IPs that can still reliably move the global box office at blockbuster scale.',
            signalText: '\'Spider-Man: Brand New Day\' crossed $1 billion overseas in 12 days, reaching $1.67 billion worldwide.',
            sourceName: 'Variety',
            sourceUrl: 'https://variety.com/2026/film/box-office/spider-man-brand-new-day-second-fastest-movie-1-billion-overseas-1236830845/',
            publishedDate: '2026-08-09'
          },
          {
            order: 9,
            tag: 'Box Office',
            section: 'entertainment',
            accentText: '$3.985B',
            headline: 'Summer Box Office On Pace To Cross $4B, Best Since 2023',
            emailSummary: 'The 2026 domestic summer box office stood at <strong>$3.985 billion</strong> through August 9, just $14.8 million from crossing $4 billion for the first time since 2023. Five films — Spider-Man: Brand New Day, The Odyssey, Toy Story 5, The Obsession, and The Backrooms — account for <strong>$2 billion</strong> of that total, half of the summer\'s domestic ticket sales.',
            whyItMatters: 'A $4 billion summer would mark Hollywood\'s strongest box-office stretch since before the pandemic, though the total is being carried by a narrow set of tentpoles rather than a broad recovery.',
            signalText: 'The 2026 domestic summer box office is on pace to cross $4 billion for the first time since 2023.',
            sourceName: 'Deadline',
            sourceUrl: 'https://deadline.com/2026/08/summer-domestic-box-office-record-spider-man-odyssey-1237029662/',
            publishedDate: '2026-08-09'
          },
          {
            order: 10,
            tag: 'Antitrust',
            section: 'entertainment',
            accentText: '$7M/Day',
            headline: 'Paramount-WBD Antitrust Trial Set For March 2027',
            emailSummary: 'A federal judge set a <strong>March 2, 2027</strong> trial date for the antitrust challenge to Paramount\'s acquisition of <strong>Warner Bros. Discovery</strong>, brought by a coalition of state attorneys general and the Writers Guild of America. Paramount must pay WBD shareholders roughly <strong>$7 million per day</strong> starting September 30 until the deal closes, meaning its liability will exceed $1 billion by the time a verdict arrives.',
            whyItMatters: 'The delay keeps one of media\'s largest pending mergers in legal limbo for at least seven more months and pushes Paramount\'s carrying costs past $1 billion before a ruling even arrives.',
            signalText: 'A judge set a March 2027 trial date for the Paramount-Warner Bros. Discovery antitrust case.',
            sourceName: 'Scripps News',
            sourceUrl: 'https://www.scrippsnews.com/us-news/paramount-warner-bros-discovery-judge-sets-2027-trial-date-for-antitrust-fight',
            publishedDate: '2026-08-04'
          }
        ]
      }
    ]
  },

  // JULY 2026
  {
    slug: 'july-2026',
    isCurrent: false,
    monthLabel: 'July 2026',
    editionTag: 'Sports · Entertainment · IP · Capital',
    publishedDate: '2026-08-02',
    dateRange: 'June 29 – August 2, 2026',
    introLine: 'Weeks 1–4 of July: Sky acquires ITV for $2.1B, Atlético Madrid signs a 10-year Live Nation deal to stage concerts at the Metropolitano, an AI \'actor\' named Tilly Norwood gets her first movie, PJL sells a $50M franchise before its 2027 launch, the Premier Lacrosse League raises $100M ahead of the Olympics, Liga F\'s assembly ratifies Pau Gasol\'s €55M investment, CazéTV locks up Euro 2028 rights in Brazil, and Isaac del Toro becomes the first Mexican Tour de France stage winner in 37 years; then Mexico sets a new U.S. soccer TV ratings record against England, FIFA\'s Infantino floats a 64-team World Cup for 2030, Netflix, Disney, and YouTube prepare to bid on the next World Cup media-rights cycle, a Khosla-led group buys the Seahawks for a record $9.6B, London City Lionesses sign Ballon d\'Or winner Alexia Putellas, TV Azteca enters bankruptcy reorganization, and Meta pulls an AI image feature after talent-agency backlash; then Pophouse buys half of Iron Maiden\'s catalog and NIL rights, the Writers Guild sues to block Paramount\'s $111B Warner acquisition, Bundesliga takes a pay cut to move onto free U.S. streaming via Fandango, Christopher Nolan\'s \'The Odyssey\' posts the best box office previews of the year, and Mexico\'s FMF gets fined over Fan ID data violations while also scrapping promotion and relegation and leaving Liga MX Femenil without a calendar; then Mexico pushes to host 36% of the 2031 Women\'s World Cup and rebuilds Liga Femenil BBVA\'s competition format and identity, Isaac del Toro becomes the first Mexican cyclist to podium at the Tour de France, Bad Bunny\'s DTMF World Tour closes at $467.5M, Rogers Communications takes full ownership of MLSE in a $4.35B buyout, \'The Odyssey\' crosses $639M globally, and Comic-Con 2026 doubles as a franchise-IP marketing platform for Marvel, HBO Max, and Amazon; then FIFA abandons a $20B plan to sell World Cup stakes after Europe, Asia and the Americas revolt, Saudi Arabia\'s PIF stops funding LIV Golf in the same week it clears the last approvals on a $55B take-private of EA, Jake Paul\'s MVP merges with the PFL, YouTube TV adds ESPN and NBC Sports, the WSL rebuilds its League Cup as the Subway Players Cup, Mattel and Reebok build a doll-and-sneaker launch around Angel Reese, \'Spider-Man: Brand New Day\' posts a $927M global opening, Netflix and AMC sign a $500M Walking Dead deal, BlackRock backs a $600M music-catalog buy, and Mexico\'s LYON wins the Free Fire world title in Paris.',
    issues: [

      // WEEK 5
      {
        slug: 'week-5-july-2026',
        issueNumber: '5',
        weekLabel: 'Week 5',
        dateRange: 'July 27 – August 2, 2026',
        publishedDate: '2026-08-02',
        issueTitle: 'Week 5 — July 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Week five of July: FIFA\'s own confederations forced Gianni Infantino to abandon a $20 billion plan to sell stakes in the World Cup, Saudi Arabia\'s sovereign fund walked away from LIV Golf in the same week it cleared the last approvals on the largest leveraged buyout ever recorded, and Spider-Man posted the second-biggest global opening in film history.',
        shareText: 'FIFA kills its $20B World Cup investment vehicle, PIF exits LIV Golf while closing a $55B EA buyout, Jake Paul\'s MVP merges with the PFL, Spider-Man opens to $927M worldwide, and Mexico\'s LYON wins a Free Fire world title — Week 5 July · Fillip.',
        coreSignal: 'The same week Saudi Arabia\'s Public Investment Fund confirmed it would stop funding LIV Golf, it cleared the last approvals on a $55 billion take-private of EA. That is the week in miniature: capital is not retreating from sport and entertainment, it is relocating to assets it can actually control. FIFA\'s members made the boundary explicit, rejecting $4.2 billion rather than let outside investors near the World Cup. Everywhere the asset is ownable — fighter rosters, song catalogs, a zombie franchise — it consolidated. Everywhere it is collectively held, capital was shown the door.',
        latamAngle: 'Two stories in this issue put Latin America on both sides of the value chain. Mexican organization LYON won the Free Fire world championship in Paris, the region\'s first title at the Esports World Cup, with Chilean player Benjamín Honores taking MVP — LatAm as a producer of competitive talent, not only an audience for it. Days later, Spider-Man: Brand New Day set all-time opening records in Brazil ($23.8M), Peru, Colombia, Chile and Ecuador, with Mexico posting the second-biggest opening in its history at $38.3M. Brazil beat Endgame in like-for-likes, in a market Hollywood has struggled to crack since Covid.',
        ecosystemNews: [
          {
            headline: 'Free Fire and Lucha Libre AAA Launch Rey de Los Luchadores',
            body: 'Garena and Lucha Libre AAA Worldwide launched Free Fire x AAA 2.0: Rey De Los Luchadores, running inside the mobile battle royale from July 31 to August 16. Rey Mysterio joins with an exclusive black, white and gold bundle, and La Parka returns with a refreshed mask. Players complete daily challenges to compete for the Megacampeonato AAA, alongside themed items including a Mysterio lowrider, a kendo stick and a championship-belt backpack.',
            sourceName: 'IGN Latinoamérica',
            sourceUrl: 'https://latam.ign.com/free-fire-game/113975/free-fire-lucha-libre-aaa-2026'
          },
          {
            headline: 'TripleMania 34 Moves to MGM Grand Garden Arena in Las Vegas',
            body: 'WWE and AAA moved night one of TripleMania 34 from the Luxor to the MGM Grand Garden Arena after the September 11 show sold out, citing unprecedented demand. The date and start time are unchanged, and night two remains at Arena CDMX on September 13. TripleMania 33 drew a record 19,691 fans and was the highest-grossing edition in the event\'s history.',
            sourceName: 'Yahoo Sports',
            sourceUrl: 'https://sports.yahoo.com/articles/wwe-announces-aaa-triplemania-venue-145438288.html'
          },
          {
            headline: 'G3X FC Wins Kings World Cup Clubs 2026 in Milan',
            body: 'G3X FC beat Alpak FC 9-5 in Milan to win Kings World Cup Clubs 2026, becoming the first non-Spanish club to take the title after Porcinos FC in 2024 and Los Troncos FC in 2025. The 14 goals made it the highest-scoring final in the competition\'s history. More than 9,000 fans attended across seven matchdays at the Kings League Arena in Cologno Monzese.',
            sourceName: 'Kings League',
            sourceUrl: 'https://kingsleague.pro/en/world-cup/news/g3x-fc-kwc-clubs-2026-champions-final-alpak'
          }
        ],
        stories: [
          {
            order: 1,
            tag: 'Governance',
            section: 'sports',
            accentText: '$20B',
            headline: 'FIFA Abandons $20B Plan to Sell World Cup Stakes',
            emailSummary: '<strong>FIFA</strong> said it will not proceed with a plan to create a <strong>$20 billion</strong> commercial arm, FIFA Forward Enterprise, that would have sold stakes in the World Cup and other tournaments to private investors. The vehicle had been targeting <strong>$4.2 billion</strong> from minority, non-controlling investors, with FIFA remaining the controlling shareholder. <strong>UEFA</strong> voted that all 55 of its member associations would boycott the World Cup if the plan advanced, and <strong>CONCACAF</strong> and the <strong>AFC</strong> also formally opposed it. President <strong>Gianni Infantino</strong> withdrew the proposal on Friday, days after announcing it.',
            whyItMatters: 'The confederations proved they can veto FIFA\'s commercial strategy outright, closing off private-capital access to the single largest media property in sport.',
            signalText: 'FIFA cancelled a plan to sell $4.2 billion in minority stakes in the World Cup.',
            sourceName: 'Deadline',
            sourceUrl: 'https://deadline.com/2026/07/fifa-scraps-plan-commercial-arm-1237015111/',
            publishedDate: '2026-07-31'
          },
          {
            order: 2,
            tag: 'Consolidation',
            section: 'sports',
            accentText: '300+ Fighters',
            headline: 'Jake Paul\'s MVP Merges With PFL Across Boxing and MMA',
            emailSummary: '<strong>Most Valuable Promotions</strong> and the <strong>Professional Fighters League</strong> merged, bringing more than <strong>300 fighters</strong> across boxing and mixed martial arts under the MVP brand. MVP co-founders <strong>Jake Paul</strong> and <strong>Nakisa Bidarian</strong> will lead the combined company, with PFL head <strong>John Martin</strong> joining the board and continuing as CEO. MVP launched in boxing in 2021 and staged its first MMA card in May, when <strong>Ronda Rousey</strong>\'s 15-second win over <strong>Gina Carano</strong> peaked at 17 million viewers globally on Netflix.',
            whyItMatters: 'Combining the number-two global MMA promotion with boxing\'s most aggressive new promoter creates a single counterweight to the UFC across both codes.',
            signalText: 'Most Valuable Promotions and the Professional Fighters League merged under the MVP brand.',
            sourceName: 'BBC Sport',
            sourceUrl: 'https://www.bbc.com/sport/articles/c9359evpwy0o',
            publishedDate: '2026-07-30'
          },
          {
            order: 3,
            tag: 'Funding',
            section: 'sports',
            accentText: '$350M',
            headline: 'LIV Golf to Cancel $40M Season Finale in Michigan',
            emailSummary: '<strong>LIV Golf</strong> is set to cancel its <strong>$40 million</strong> team championship, scheduled for August 27–30 at The Cardinal at Saint John\'s Resort outside Detroit. It is the circuit\'s second cancellation of the season after LIV Golf Louisiana in late June, cutting the 2026 calendar from 14 events to 12. Saudi Arabia\'s <strong>Public Investment Fund</strong> has said it will stop funding the league after this season, and LIV is seeking up to <strong>$350 million</strong> from new investors to continue into 2027.',
            whyItMatters: 'A sovereign wealth fund withdrawing from the league it built forces LIV to prove commercial viability on open-market terms for the first time.',
            signalText: 'Saudi Arabia\'s Public Investment Fund will stop funding LIV Golf after the 2026 season.',
            sourceName: 'Yahoo Sports',
            sourceUrl: 'https://sports.yahoo.com/articles/liv-golf-to-cancel-40m-season-finale-in-michigan-193416138.html',
            publishedDate: '2026-07-28'
          },
          {
            order: 4,
            tag: 'Media Rights',
            section: 'sports',
            accentText: '13.8%',
            headline: 'YouTube TV Adds ESPN and NBC Sports to Lineup',
            emailSummary: '<strong>YouTube TV</strong> integrated <strong>ESPN Unlimited</strong> directly into its service and signed a long-term carriage extension with <strong>NBCUniversal</strong>, which will also produce select premiere live sporting events for YouTube. Peacock joins YouTube Premium\'s ad-free tier next year. YouTube accounted for <strong>13.8%</strong> of all U.S. television viewing in May per Nielsen, ahead of Netflix at 8%, and YouTube TV has passed <strong>10 million subscribers</strong>, trailing only Charter (12.5M) and Comcast (10.67M).',
            whyItMatters: 'The biggest legacy sports broadcasters are now distributing through YouTube rather than competing with it, concentrating sports advertising on a single platform.',
            signalText: 'YouTube TV added ESPN Unlimited and extended its carriage agreement with NBCUniversal.',
            sourceName: 'Forbes',
            sourceUrl: 'https://www.forbes.com/sites/gabrielalinzainescu/2026/07/29/youtube-tv-adds-espn-and-nbc-sports-as-ad-dollars-follow-the-audience/',
            publishedDate: '2026-07-29'
          },
          {
            order: 5,
            tag: 'Sponsorship',
            section: 'sports',
            accentText: '23 Clubs',
            headline: 'WSL Rebrands League Cup as Subway Players Cup',
            emailSummary: '<strong>WSL Football</strong> extended its partnership with <strong>Subway</strong> through a multi-year deal and rebranded the League Cup as the <strong>Subway Players Cup</strong> from the 2026/27 season. The competition moves to a Swiss-model league phase with <strong>23 clubs</strong>, each playing a minimum of six matches, before an eight-team knockout round. Clubs in the UEFA Women\'s Champions League are excluded to ease fixture congestion, and drawn matches go straight to penalties — worth two points to the winner and one to the loser. The final is set for March 13–14, 2027.',
            whyItMatters: 'Redesigning a cup competition around squad depth and a named title sponsor shows women\'s football building commercial properties tailored to its own calendar rather than copying the men\'s format.',
            signalText: 'WSL Football renamed its League Cup the Subway Players Cup under a multi-year sponsorship extension.',
            sourceName: 'Her Football Hub',
            sourceUrl: 'https://herfootballhub.com/wsl-football-launches-subway-players-cup-with-player-welfare-at-its-core/',
            publishedDate: '2026-07-28'
          },
          {
            order: 6,
            tag: 'Esports',
            section: 'sports',
            accentText: '$300,000',
            headline: 'Mexico\'s LYON Wins Free Fire Title at Esports World Cup',
            emailSummary: 'Mexican organization <strong>LYON</strong> won the <strong>Free Fire</strong> world championship at the <strong>Esports World Cup 2026</strong> in Paris, the first Latin American squad to take the title there. The win carries a <strong>$300,000</strong> prize and the first direct berth at the Free Fire Global Finals in Bangkok. On the fifth map of the final, LYON set an EWC record with <strong>33 eliminations</strong>, beating Team Falcons\' previous mark of 28. Chilean player <strong>Benjamín "gamezk!ng" Honores</strong> was named MVP with 60 eliminations and a $25,000 bonus.',
            whyItMatters: 'A Latin American roster winning the largest event on the esports calendar gives regional organizations a proven case for sponsorship and investment at global rates.',
            signalText: 'Mexican esports organization LYON won the Free Fire world championship at the Esports World Cup.',
            sourceName: 'IGN Latinoamérica',
            sourceUrl: 'https://latam.ign.com/esports-1/113928/lyon-campeon-mundial-free-fire-ewc-2026',
            publishedDate: '2026-07-29'
          },
          {
            order: 7,
            tag: 'Box Office',
            section: 'entertainment',
            accentText: '$927M',
            headline: 'Spider-Man: Brand New Day Opens to $927M Worldwide',
            emailSummary: '<strong>Spider-Man: Brand New Day</strong> opened to <strong>$927 million</strong> worldwide across 90,000 screens, the second-biggest global debut in industry history behind <strong>Avengers: Endgame</strong>\'s $1.22 billion. Sony had projected $425 million. International contributed <strong>$572 million</strong> from 66 markets, led by <strong>China</strong> at $121 million — the biggest post-Covid Marvel opening there — and the United Kingdom at $49 million. The film set all-time opening records in France, India, Brazil, Spain and eight other markets.',
            whyItMatters: 'A single title more than doubling studio projections confirms theatrical demand is concentrating in a handful of franchise events rather than spreading across the release slate.',
            signalText: 'Spider-Man: Brand New Day opened to $927 million worldwide, the second-biggest global opening ever.',
            sourceName: 'Deadline',
            sourceUrl: 'https://deadline.com/2026/08/box-office-global-spider-man-brand-new-day-1237015459/',
            publishedDate: '2026-08-02'
          },
          {
            order: 8,
            tag: 'Streaming Rights',
            section: 'entertainment',
            accentText: '$500M',
            headline: 'Netflix and AMC Sign $500M Walking Dead Streaming Deal',
            emailSummary: '<strong>AMC Global Media</strong> and <strong>Netflix</strong> signed a five-year, <strong>$500 million</strong> global streaming rights deal covering the full <strong>Walking Dead</strong> universe — some <strong>371 episodes</strong> across the original series and six spin-offs. The agreement expands the franchise into new Netflix territories including the U.K., Italy, Australia and New Zealand, and is co-exclusive, allowing <strong>AMC+</strong> to stream the original series for the first time in 2027. AMC reported quarterly revenue of $547 million, down 9%, but raised guidance on the back of the deal.',
            whyItMatters: 'A mid-size studio monetizing a completed franchise library at nine figures shows catalog IP still commands premium pricing even as new-content budgets tighten.',
            signalText: 'Netflix and AMC signed a five-year, $500 million streaming deal for The Walking Dead universe.',
            sourceName: 'The Hollywood Reporter',
            sourceUrl: 'https://www.hollywoodreporter.com/tv/tv-news/netflix-walking-dead-streaming-deal-amc-global-media-1236659933/',
            publishedDate: '2026-07-30'
          },
          {
            order: 9,
            tag: 'Music IP',
            section: 'entertainment',
            accentText: '$600M+',
            headline: 'Influence Media and BlackRock Acquire Anthem Entertainment Catalogs',
            emailSummary: '<strong>Influence Media Partners</strong> agreed to acquire <strong>Anthem Entertainment</strong>\'s catalogs for more than <strong>$600 million</strong>, with capital provided by funds and accounts managed by <strong>BlackRock</strong> affiliates. The assets span music publishing, film and television publishing, and master recordings — over <strong>24,000 released songs</strong> plus more than 60,000 unexploited works, including <strong>Britney Spears</strong>, Justin Timberlake, Timbaland and Rush, alongside publishing tied to the Spider-Man and Men in Black franchises. The deal is expected to close in Q4 2026.',
            whyItMatters: 'BlackRock funding a nine-figure catalog purchase treats music rights as scaled infrastructure assets rather than entertainment bets, holding up valuations for large catalogs.',
            signalText: 'Influence Media and BlackRock agreed to buy Anthem Entertainment\'s catalogs for over $600 million.',
            sourceName: 'Yahoo Finance',
            sourceUrl: 'https://finance.yahoo.com/media-advertising/articles/influence-media-partners-signs-agreement-170500757.html',
            publishedDate: '2026-07-29'
          },
          {
            order: 10,
            tag: 'Buyout',
            section: 'entertainment',
            accentText: '$55B',
            headline: 'EA Set to Close $55B Take-Private, Largest Buyout Ever',
            emailSummary: '<strong>Electronic Arts</strong> expects to close its <strong>$55 billion</strong> take-private on <strong>August 4</strong>, described as the largest leveraged buyout ever recorded. The buyers are Saudi Arabia\'s <strong>Public Investment Fund</strong>, <strong>Silver Lake</strong> and <strong>Affinity Partners</strong>, with all required regulatory approvals obtained as of July 30. CEO <strong>Andrew Wilson</strong> stays in place and the company remains headquartered in Redwood City. EA ends a 35-year run as a public company on 2025 revenue of $7.5 billion.',
            whyItMatters: 'Taking the owner of EA Sports FC and Madden private removes the largest sports-gaming rights holder from public-market disclosure and quarterly earnings pressure.',
            signalText: 'Electronic Arts will close a $55 billion take-private led by Saudi Arabia\'s Public Investment Fund.',
            sourceName: 'Yahoo Finance',
            sourceUrl: 'https://finance.yahoo.com/markets/stocks/articles/ea-set-close-55-billion-194300015.html',
            publishedDate: '2026-07-31'
          },
          {
            order: 11,
            tag: 'IP Licensing',
            section: 'entertainment',
            accentText: '3 Categories',
            headline: 'Barbie and Reebok Launch Angel Reese Doll and Sneaker',
            emailSummary: '<strong>Mattel</strong> introduced a <strong>Barbie Signature</strong> doll modeled on basketball player <strong>Angel Reese</strong>, wearing the <strong>Reebok Angel Reese 1</strong> shoe in a Barbie pink colorway that is also being sold to consumers in adult and kids\' sizes. The doll went on sale July 24 through Target, Walmart, Amazon and Mattel Shop; the shoe arrives <strong>August 3</strong> via Reebok.com, Dick\'s Sporting Goods and Foot Locker. Both launched at <strong>TOGETHXR House</strong> in Chicago, where Reese is a co-owner, alongside a limited-edition apparel line.',
            whyItMatters: 'Mattel is exploiting one athlete\'s likeness across three product categories at once — doll, footwear and apparel — running an active sports career as a licensable IP franchise rather than an endorsement slot.',
            signalText: 'Mattel released a Barbie Signature doll of Angel Reese with a matching Reebok shoe.',
            sourceName: 'Indian Retailer',
            sourceUrl: 'https://indianretailer.com/brandlicense/archives/news/barbie-x-reebok-celebrate-angel-reese-new-doll-and-basketball-shoes.n5711',
            publishedDate: '2026-07-27'
          }
        ]
      },

      // WEEK 4
      {
        slug: 'week-4-july-2026',
        issueNumber: '4',
        weekLabel: 'Week 4',
        dateRange: 'July 18–26, 2026',
        publishedDate: '2026-07-26',
        issueTitle: 'Week 4 — July 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Week four of July: Mexico moved on multiple fronts — a bigger World Cup hosting bid, a rebuilt women\'s league, and Isaac del Toro\'s historic Tour de France podium — while Bad Bunny closed a record-breaking world tour, Rogers took full control of MLSE, and Comic-Con doubled as a coordinated IP-marketing platform for Marvel, HBO Max, and Amazon.',
        shareText: 'Mexico eyes 36% of the 2031 Women\'s World Cup, Liga Femenil BBVA rebrands, Isaac del Toro becomes the first Mexican Tour de France podium finisher, Bad Bunny\'s tour closes at $467.5M, and Rogers takes full ownership of MLSE — Week 4 July · Fillip.',
        coreSignal: 'This week\'s stories share a common thread: legacy institutions restructuring themselves to capture value they were previously leaving on the table. Mexico\'s football federation is fighting for a bigger hosting share, its women\'s league rebuilt its own competition format and brand, tennis is renegotiating who actually gets paid from tournament revenue, and Rogers consolidated full ownership of MLSE before selling passive stakes back out. Even Hollywood\'s IP is being restructured — Paramount treating theatrical release as a formality, not a revenue channel, for its next franchise bet.',
        latamAngle: 'Mexico\'s sports and culture ecosystem had a genuinely strong week. The country\'s federation is pushing to nearly triple its match share for the 2031 Women\'s World Cup bid, its top women\'s league just executed a two-year competition overhaul under a new BBVA-backed identity, and Isaac del Toro became the first Mexican cyclist ever to podium at the Tour de France. Layered on top, Bad Bunny\'s record-breaking DTMF World Tour posted its single best-selling engagement anywhere in the world at Mexico City\'s Estadio GNP Seguros — 518,000 tickets across eight shows. Together, these signal Mexico functioning simultaneously as a growing sports-hosting power, a competitive-sport talent producer, and the biggest live-entertainment market in Latin America.',
        ecosystemNews: [
          {
            headline: 'Mattel and WWE Launch AAA Lucha Libre Action Figures',
            body: 'Mattel and WWE announced a global partnership to produce action figures of Lucha Libre AAA Worldwide stars, unveiled at San Diego Comic-Con. The inaugural lineup includes Psycho Clown, El Hijo del Vikingo, La Parka, and Mr. Iguana, each figure capturing AAA\'s signature máscaras and ring personas. Mattel Creations also released a made-to-order Mr. Iguana figure exclusively at Comic-Con as the collection\'s first product, ahead of a full Summer 2027 launch.',
            sourceName: 'Récord',
            sourceUrl: 'https://www.record.com.mx/historia/mattel-lanzara-figuras-de-accion-de-lucha-libre-aaa-junto-a-las-estrellas-de-wwe-2026072317440897172'
          },
          {
            headline: 'Dominik Mysterio Betrays El Grande Americano, Joins El Ojo',
            body: 'At AAA\'s Verano de Escándalo 2026, reigning Megacampeón Dominik Mysterio turned on tag-team partner El Grande Americano mid-match against Los Perros del Mal, handing Americano the loss and confirming his allegiance to El Ojo. The faction, led by Dorian Roldán and Omos, now adds Mysterio as its headline act following Hijo del Vikingo\'s injury, setting up a direct confrontation with Americano\'s title defense at TripleMania 34.',
            sourceName: 'Récord',
            sourceUrl: 'https://www.record.com.mx/historia/dominik-mysterio-traiciona-a-el-grande-americano-y-se-une-a-el-ojo-rumbo-a-triplemania-34-2026072605302196604'
          }
        ],
        stories: [
          {
            order: 1,
            tag: 'Hosting Bid',
            section: 'sports',
            accentText: '36%',
            headline: 'Mexico Seeks 36% of 2031 Women\'s World Cup Matches',
            emailSummary: 'Mexico is seeking to host between <strong>28 and 30 matches</strong> — roughly <strong>36%</strong> of the schedule — as part of a joint bid with the <strong>United States, Costa Rica, and Jamaica</strong> for the <strong>2031 FIFA Women\'s World Cup</strong>. That would more than double Mexico\'s 12.5% match share (13 of 104 games) from the 2026 men\'s tournament. The bid documentation process is already underway, with venues expected to reuse 2026 infrastructure including <strong>Estadio Banorte, Estadio BBVA,</strong> and <strong>Estadio Akron</strong>.',
            whyItMatters: 'Hosting more than a third of a Women\'s World Cup would give Mexico outsized commercial exposure — sponsorship, ticketing, tourism — relative to its 2026 men\'s tournament share.',
            signalText: 'Mexico is seeking to host 28 to 30 matches of the 2031 Women\'s World Cup.',
            sourceName: 'Fox Sports MX',
            sourceUrl: 'https://www.foxsports.com.mx/2026/07/24/mundialazo-femenil-en-casa-mexico-busca-albergar-hasta-30-partidos-de-la-edicion-de-2031/',
            publishedDate: '2026-07-24'
          },
          {
            order: 2,
            tag: 'League Structure',
            section: 'sports',
            accentText: '14 Games',
            headline: 'Liga Femenil BBVA Overhauls Format, Drops \'MX\' From Name',
            emailSummary: 'Liga MX Femenil rebranded as <strong>Liga Femenil BBVA</strong>, dropping "MX" from its name, and unveiled a new logo and neon color identity for the <strong>Apertura 2026</strong> season starting July 31. The competition format changes to <strong>three blocks of six clubs</strong> playing a <strong>14-game group stage</strong> before a cross-bracket knockout round. President <strong>Mariana Gutiérrez</strong> said the two-year overhaul aims to reduce player workload and better align the calendar with national-team competitions.',
            whyItMatters: 'Cutting scheduled games and rebranding around a standalone identity signals Mexico\'s women\'s league prioritizing sponsor and broadcast appeal over simply mirroring the men\'s format.',
            signalText: 'Liga MX Femenil rebranded as Liga Femenil BBVA and cut its group-stage games to 14.',
            sourceName: 'Marca MX',
            sourceUrl: 'https://www.marca.com/mx/futbol/liga-mx-femenil/2026/07/24/futbol-femenino-mexico-transforma-renace-liga-femenil-bbva-complejo-sistema-competencia.html',
            publishedDate: '2026-07-23'
          },
          {
            order: 3,
            tag: 'Media Rights',
            section: 'sports',
            accentText: 'Through 2030',
            headline: 'CazéTV Acquires WTA Brazil Broadcast Rights Through 2030',
            emailSummary: '<strong>CazéTV</strong>, the YouTube-based streaming platform owned by Casimiro Miguel, signed a deal to broadcast <strong>WTA 250, 500, and 1000</strong> tournaments in Brazil through <strong>2030</strong>. Financial terms were not disclosed. The agreement adds women\'s tennis to a sports portfolio that already includes recently-signed UEFA and LaLiga rights, and follows CazéTV\'s record 23 million simultaneous devices during its 2026 World Cup coverage.',
            whyItMatters: 'A YouTube-native broadcaster locking up multi-year women\'s tennis rights shows streaming platforms outbidding traditional broadcasters for recurring international sports content in Brazil.',
            signalText: 'CazéTV acquired broadcast rights to WTA tournaments in Brazil through 2030.',
            sourceName: '2Playbook',
            sourceUrl: 'https://www.2playbook.com/media/cazetv-suma-sigue-se-hace-con-derechos-wta-en-brasil-hasta-2030_23070_102.html',
            publishedDate: '2026-07-23'
          },
          {
            order: 4,
            tag: 'Player Compensation',
            section: 'sports',
            accentText: '16% → 22%',
            headline: 'French Open Offers Players Grand Slam Revenue Share',
            emailSummary: 'The <strong>French Open</strong> has offered to become the first Grand Slam to tie player prize money to a fixed share of tournament revenue, proposing <strong>16%</strong> immediately and rising to <strong>22% by 2030</strong>. Roland Garros made the offer to players\' representative <strong>Larry Scott</strong> during talks at Wimbledon. The agreement has not yet been finalized, and the All England Club has separately signaled openness to funding player pensions and healthcare.',
            whyItMatters: 'A Grand Slam tying prize money to a fixed revenue percentage would set a financial precedent the other three majors, including the US Open, would face pressure to match.',
            signalText: 'The French Open offered players a revenue share starting at 16%, rising to 22% by 2030.',
            sourceName: 'The Irish Times',
            sourceUrl: 'https://www.irishtimes.com/sport/tennis/2026/07/21/french-open-becomes-first-grand-slam-to-offer-players-share-of-tournament-revenue/',
            publishedDate: '2026-07-21'
          },
          {
            order: 5,
            tag: 'Ownership · M&A',
            section: 'sports',
            accentText: '$4.35B',
            headline: 'Rogers Completes $4.35B MLSE Buyout, Plans Minority Sale',
            emailSummary: '<strong>Rogers Communications</strong> completed its purchase of the remaining <strong>25% stake</strong> in <strong>Maple Leaf Sports & Entertainment (MLSE)</strong> from Larry Tanenbaum\'s Kilmer Sports for <strong>$4.35 billion</strong>, taking full ownership of the Maple Leafs, Raptors, Toronto FC, and Argonauts. The deal drove a <strong>$726 million</strong> net loss in Rogers\' Q2 results due to a related non-cash charge. Rogers now plans to sell non-voting minority stakes in its combined sports and media portfolio, valued at over <strong>$25 billion</strong>, by the first half of 2027.',
            whyItMatters: 'Consolidating full ownership before selling passive minority stakes lets Rogers monetize MLSE\'s value without ceding operating control of Toronto\'s four major pro franchises.',
            signalText: 'Rogers Communications paid $4.35 billion for full ownership of Maple Leaf Sports & Entertainment.',
            sourceName: 'Yahoo Finance',
            sourceUrl: 'https://ca.finance.yahoo.com/news/rogers-communications-reports-q2-loss-113755551.html',
            publishedDate: '2026-07-22'
          },
          {
            order: 6,
            tag: 'Sports Milestone',
            section: 'sports',
            accentText: '3rd Place',
            headline: 'Isaac Del Toro Becomes First Mexican Tour De France Podium',
            emailSummary: '<strong>Isaac del Toro</strong> finished <strong>3rd overall</strong> in the general classification of the <strong>2026 Tour de France</strong>, becoming the first Mexican cyclist to reach the podium in the race\'s history. He also won the tournament\'s <strong>best young rider</strong> classification. Tadej Pogačar won his fifth Tour title on the final stage into Paris, with Remco Evenepoel finishing second, 6:26 behind.',
            whyItMatters: 'A first-ever Mexican Tour de France podium is a milestone moment for the country\'s sports ecosystem and its growing international cycling visibility, independent of any deal or capital signal.',
            signalText: 'Isaac del Toro became the first Mexican cyclist to podium at the Tour de France.',
            sourceName: 'ESPN México',
            sourceUrl: 'https://www.espn.com.mx/ciclismo/nota/_/id/17048552/tour-de-francia-isaac-del-toro-hace-historia-y-confirma-podio',
            publishedDate: '2026-07-26'
          },
          {
            order: 7,
            tag: 'Live Events · Touring',
            section: 'entertainment',
            accentText: '$467.5M',
            headline: 'Bad Bunny\'s DTMF Tour Grosses $467.5 Million Worldwide',
            emailSummary: '<strong>Bad Bunny</strong>\'s Debí Tirar Más Fotos World Tour closed after <strong>55 shows</strong> across five continents, grossing <strong>$467.5 million</strong> and selling <strong>3.1 million tickets</strong> — the highest-grossing and best-selling tour by a male Latin artist in history, surpassing Luis Miguel\'s 2023-24 tour. The tour\'s biggest stop was eight shows at Mexico City\'s Estadio GNP Seguros, which brought in <strong>$88 million</strong> from <strong>518,000 tickets</strong> — the best-selling concert engagement ever recorded in Mexico. Bad Bunny played no U.S. dates.',
            whyItMatters: 'A Latin artist setting touring records while deliberately skipping the U.S. market shows Latin America and Europe alone can now sustain a record-breaking global stadium tour.',
            signalText: 'Bad Bunny\'s DTMF World Tour grossed $467.5 million across 55 shows on five continents.',
            sourceName: 'Billboard',
            sourceUrl: 'https://www.billboard.com/lists/bad-bunny-record-breaking-world-tour/',
            publishedDate: '2026-07-24'
          },
          {
            order: 8,
            tag: 'Box Office',
            section: 'entertainment',
            accentText: '$639.6M',
            headline: '\'The Odyssey\' Tops $639 Million At Global Box Office',
            emailSummary: '<strong>Christopher Nolan</strong>\'s <strong>"The Odyssey"</strong> has grossed <strong>$639.6 million</strong> globally after two weekends — <strong>$353.2 million</strong> international and <strong>$284.4 million</strong> domestic — on a <strong>$250 million</strong> budget from Universal. <strong>IMAX</strong> alone contributed <strong>$140 million</strong> in ticket sales, the second-fastest title in IMAX history to cross $100 million, behind only "Avengers: Endgame."',
            whyItMatters: 'A three-hour R-rated mythological epic outperforming most franchise tentpoles shows premium-format demand, not IP recognition, is now the stronger box office driver.',
            signalText: '\'The Odyssey\' grossed $639.6 million globally in its first two weekends of release.',
            sourceName: 'Variety',
            sourceUrl: 'https://variety.com/2026/film/box-office/the-odyssey-global-box-office-600-million-imax-1236821428/',
            publishedDate: '2026-07-26'
          },
          {
            order: 9,
            tag: 'Live Events · IP',
            section: 'entertainment',
            accentText: '135,000+ Attendees',
            headline: 'Comic-Con 2026 Showcases Major Franchise IP Moves',
            emailSummary: 'San Diego Comic-Con drew over <strong>135,000-160,000</strong> badge holders across four days, with major studios using the event to unveil franchise moves: Marvel cast <strong>Ryan Gosling</strong> as Ghost Rider and confirmed <strong>Ryan Coogler</strong> will direct Black Panther 3 with <strong>David Jonsson</strong> as the new Black Panther; HBO Max revealed casting for its "Lanterns" series; Amazon MGM unveiled "Spaceballs: The New One"; and Prime Video previewed Season 3 of "The Lord of the Rings: The Rings of Power," premiering November 11.',
            whyItMatters: 'Studios concentrating casting reveals and franchise-continuation news at a single fan convention shows Comic-Con functioning as a coordinated IP-marketing platform, not just a fan event.',
            signalText: 'Marvel, HBO Max, Amazon MGM, and Prime Video all made major franchise announcements at Comic-Con 2026.',
            sourceName: 'Forbes',
            sourceUrl: 'https://www.forbes.com/sites/laurasirikul/2026/07/26/comic-con-2026-all-the-biggest-announcements-and-major-reveals/',
            publishedDate: '2026-07-26'
          },
          {
            order: 10,
            tag: 'Streaming · IP Revival',
            section: 'entertainment',
            accentText: 'July 25',
            headline: '\'Avatar Aang\' Ends 12-Year Franchise Gap On Paramount+',
            emailSummary: '<strong>"Avatar Aang: The Last Airbender,"</strong> the first release from <strong>Avatar Studios</strong>, ends a 12-year gap since "The Legend of Korra" concluded in 2014. Paramount is releasing the animated feature through a <strong>limited, awards-qualifying theatrical run</strong> in New York and Los Angeles only, before it streams on <strong>Paramount+</strong> starting <strong>July 25</strong>. The strategy prioritizes streaming distribution over a wide theatrical release for the franchise\'s continuation.',
            whyItMatters: 'Routing a flagship franchise revival through a token theatrical run straight to streaming shows Paramount treating theatrical release as an awards formality rather than a real revenue channel.',
            signalText: '"Avatar Aang: The Last Airbender" streams on Paramount+ starting July 25 after a limited theatrical run.',
            sourceName: 'Variety',
            sourceUrl: 'https://variety.com/2026/tv/reviews/avatar-aang-the-last-airbender-review-sequel-film-1236818576/',
            publishedDate: '2026-07-25'
          }
        ]
      },

      // WEEK 3
      {
        slug: 'week-3-july-2026',
        issueNumber: '3',
        weekLabel: 'Week 3',
        dateRange: 'July 13–17, 2026',
        publishedDate: '2026-07-17',
        issueTitle: 'Week 3 — July 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Week three of July: Pophouse bought half of Iron Maiden\'s catalog and NIL rights, the Writers Guild sued to block Paramount\'s $111B Warner acquisition, Bundesliga took a pay cut to move onto free U.S. streaming via Fandango, and Mexico\'s FMF got fined over Fan ID data while also scrapping promotion and relegation and leaving Liga MX Femenil without a calendar.',
        shareText: 'Pophouse buys half of Iron Maiden\'s IP, the WGA sues to block Paramount\'s $111B Warner deal, Bundesliga takes a pay cut for free U.S. streaming, and Mexico\'s FMF gets fined over Fan ID while scrapping promotion/relegation — Week 3 July · Fillip.',
        coreSignal: 'This week showed two versions of the same trade: content owners giving up certainty for reach, and league bodies giving up accountability for control. Pophouse repeated its Kiss playbook on Iron Maiden, Bundesliga took a real fee cut to move onto free ad-supported streaming, and Fanatics Fest proved a merchandise convention has become a real sports IP platform in its own right. Meanwhile Mexico\'s football federation and top leagues spent the week trading fan protections and competitive integrity for tighter administrative control, on both the men\'s and women\'s side.',
        latamAngle: 'Mexican football governance faced scrutiny from three directions this week. The FMF was fined 42.8 million pesos for mishandling Fan ID biometric data, its Executive Committee permanently eliminated promotion and relegation for 2026-27 over a CAS recommendation to restore it, and Liga MX Femenil enters its tenth season still without an announced Apertura calendar. None of these are isolated incidents — together they show Mexico\'s top football authorities consistently trading fan protections and competitive integrity for administrative and financial control, in both the men\'s and women\'s game.',
        ecosystemNews: [
          {
            headline: 'WWE/AAA Worlds Collide Set for Chicago in September',
            body: 'WWE and AAA announced the third Worlds Collide event for September 26 at Allstate Arena in Chicago — deliberately scheduled the same night as AEW All Out, just 20 minutes away at NOW Arena. It continues a pattern of head-to-head date clashes between WWE and AEW, following Forbidden Door and last year\'s Wrestlepalooza. Presale tickets open July 23, with general sale the following day.',
            sourceName: 'Wrestling Inc.',
            sourceUrl: 'https://www.wrestlinginc.com/2216698/wwe-aaa-worlds-collide-set-aew-all-out-chicagoland/'
          }
        ],
        stories: [
          {
            order: 1,
            tag: 'Media Rights',
            section: 'sports',
            accentText: '$100M',
            headline: 'Bundesliga Signs $100M, Five-Year US TV Deal',
            emailSummary: '<strong>Versant</strong> acquired U.S. broadcast rights to the <strong>Bundesliga</strong> for <strong>$100 million over five years</strong> ($20M annually), moving games from ESPN+ to <strong>USA Network</strong> and <strong>Fandango</strong>. The new deal is roughly a <strong>33% cut</strong> from Bundesliga\'s prior $30 million-per-year ESPN arrangement. USA Network will air at least 30 matches, with the remaining 250-plus games streaming free on Fandango.',
            whyItMatters: 'Bundesliga taking a pay cut to trade paywalled reach for a free, ad-supported streaming platform shows overseas soccer leagues sacrificing rights fees for U.S. audience size.',
            signalText: 'Versant acquired U.S. Bundesliga broadcast rights for $100 million over five years.',
            sourceName: 'Yahoo Sports',
            sourceUrl: 'https://sports.yahoo.com/articles/usa-network-fandango-secure-bundesliga-230005005.html',
            publishedDate: '2026-07-14'
          },
          {
            order: 2,
            tag: 'Governance · Fines',
            section: 'sports',
            accentText: '$42.8M MXN',
            headline: 'SABG Fines FMF Over Fan ID Data Violations',
            emailSummary: 'Mexico\'s anti-corruption authority <strong>SABG</strong> fined the <strong>Mexican Football Federation (FMF)</strong> <strong>42,849,095 pesos</strong> for mishandling biometric data collected through its stadium <strong>Fan ID</strong> system. Regulators found the FMF failed to disclose that fan photos qualified as sensitive personal data and collected consent through a website checkbox rather than a verifiable signature. The FMF can still appeal the ruling.',
            whyItMatters: 'A formal fine over how a federation handles fan biometric data sets a compliance precedent just as more leagues adopt facial-recognition stadium entry systems.',
            signalText: 'Mexico\'s SABG fined the FMF 42.8 million pesos over Fan ID data violations.',
            sourceName: 'El Economista',
            sourceUrl: 'https://www.eleconomista.com.mx/deportes/multan-fmf-incumplir-reglas-datos-biometricos-fan-id-20260712-822828.html',
            publishedDate: '2026-07-12'
          },
          {
            order: 3,
            tag: 'League Structure',
            section: 'sports',
            headline: 'Liga MX Permanently Eliminates Promotion and Relegation',
            emailSummary: 'The <strong>FMF\'s Executive Committee</strong> formally eliminated promotion and relegation between <strong>Liga MX</strong> and <strong>Liga de Expansión MX</strong> for the 2026-27 season, writing the change into <strong>Article 35</strong> of the new competition rules. The mechanism was first suspended in 2020 citing pandemic-era financial stability, and the decision overrides a <strong>Court of Arbitration for Sport (CAS)</strong> recommendation to restore sporting merit.',
            whyItMatters: 'Locking out relegation protects Liga MX franchise values from the financial risk of the drop, at the direct expense of competitive integrity.',
            signalText: 'Liga MX\'s Executive Committee permanently eliminated promotion and relegation for 2026-27.',
            sourceName: 'Récord',
            sourceUrl: 'https://www.record.com.mx/historia/oficial-no-habra-ascenso-y-descenso-en-la-liga-mx-2026071601450237007',
            publishedDate: '2026-07-15'
          },
          {
            order: 4,
            tag: 'Governance · Scheduling',
            section: 'sports',
            accentText: '18 Clubs',
            headline: 'Liga MX Femenil Still Lacks Apertura 2026 Calendar',
            emailSummary: 'Nearly a decade into <strong>Liga MX Femenil</strong>\'s existence, the league still has no announced start date for its <strong>Apertura 2026</strong> tournament. A new format splits <strong>18 clubs</strong> into two groups playing eight regular-season games each, with the top four from each group advancing to playoffs. Clubs criticized the structure after learning their initial opponents, and the league says a full calendar will be released July 23.',
            whyItMatters: 'Repeated late-notice scheduling changes for the women\'s league, blamed partly on prioritizing men\'s-league logistics, signal it still isn\'t run with the same operational discipline as Liga MX.',
            signalText: 'Liga MX Femenil has no announced Apertura 2026 start date as of mid-July.',
            sourceName: 'Récord',
            sourceUrl: 'https://www.record.com.mx/historia/y-el-calendario-de-la-femenil-para-cuando-la-tardanza-desata-confusion-y-criticas-2026071700332432185',
            publishedDate: '2026-07-17'
          },
          {
            order: 5,
            tag: 'Sports IP · Live Events',
            section: 'sports',
            headline: 'Fanatics Fest Cements Itself as a Sports IP Platform',
            emailSummary: '<strong>Fanatics Fest</strong>, the company\'s branded fan convention in New York, hosted <strong>LeBron James</strong> for a live taping of his "Mind the Game" podcast with <strong>Tyrese Haliburton</strong>. The event has become a recurring venue for major NBA news — <strong>Kevin Durant</strong>\'s trade to the Rockets surfaced there the previous year — turning what began as a retail and autograph convention into a de facto media and IP platform for the league.',
            whyItMatters: 'Fanatics Fest evolving from a merchandise convention into the venue where league-defining news breaks shows Fanatics building real media and IP leverage well beyond its trading-card and autograph business.',
            signalText: 'Fanatics Fest has become a recurring venue where major NBA news breaks.',
            sourceName: 'Yahoo Sports',
            sourceUrl: 'https://sports.yahoo.com/nba/article/lebron-james-mum-on-free-agency-destination-after-tyrese-haliburton-inquires-about-decision-at-fanatics-fest-174410964.html',
            publishedDate: '2026-07-16'
          },
          {
            order: 6,
            tag: 'Live Events',
            section: 'sports',
            accentText: '35K Runners',
            headline: 'CDMX Half Marathon Draws 35,000 Runners',
            emailSummary: 'The 19th edition of the <strong>Mexico City Half Marathon</strong> drew <strong>35,000 runners</strong> along a 21-kilometer route from Alameda Central to the Ángel de la Independencia. Kenyan runners <strong>Simon Maywa</strong> and <strong>Gladys Cherop Longari</strong> won the men\'s and women\'s overall titles, while paralympic rower <strong>Michel Muñoz</strong> completed the course on a hand-propelled skateboard.',
            whyItMatters: 'A 35,000-runner field makes CDMX\'s half marathon one of Latin America\'s largest recurring mass-participation sporting events, though this year\'s race carries no reported sponsorship or economic-impact figures.',
            signalText: 'The Mexico City Half Marathon drew 35,000 runners across its 19th edition.',
            sourceName: 'IMER',
            sourceUrl: 'https://noticias.imer.mx/blog/entre-velocidad-e-inclusion-35-mil-corredores-recorren-el-xix-medio-maraton-de-la-cdmx/',
            publishedDate: '2026-07-12'
          },
          {
            order: 7,
            tag: 'Music IP · Catalog',
            section: 'entertainment',
            accentText: '50% Stake',
            headline: 'Pophouse Acquires 50% Stake in Iron Maiden IP',
            emailSummary: '<strong>Pophouse Entertainment</strong>, the investment firm co-founded by ABBA\'s <strong>Björn Ulvaeus</strong>, acquired a <strong>50% stake</strong> in <strong>Iron Maiden</strong>\'s publishing and master recording rights, plus the band\'s name, image, and likeness rights, including mascot <strong>Eddie</strong>. Terms were undisclosed, though Pophouse paid upward of <strong>$300 million</strong> for a comparable deal with <strong>Kiss</strong>. Plans include a cinematic project filming the band\'s "Run for Your Lives" tour and a digital universe built around Eddie.',
            whyItMatters: 'Pophouse extending its buy-the-brand-not-just-the-catalog model to a second legacy metal act confirms a repeatable playbook for monetizing heritage rock IP beyond streaming royalties.',
            signalText: 'Pophouse acquired a 50% stake in Iron Maiden\'s music and NIL rights.',
            sourceName: 'Variety',
            sourceUrl: 'https://variety.com/2026/music/news/iron-maiden-sells-music-catalog-to-pophouse-1236810440/',
            publishedDate: '2026-07-14'
          },
          {
            order: 8,
            tag: 'Streaming · Sports Doc',
            section: 'entertainment',
            accentText: '240+ Countries',
            headline: 'Prime Video Sets August Release for Djokovic Documentary',
            emailSummary: '<strong>Prime Video</strong> released the trailer for <strong>"Novak Djokovic: The Wolf in Winter,"</strong> premiering <strong>August 20</strong> in more than <strong>240 countries and territories</strong>. Directed by <strong>Jason Hehir</strong> (The Last Dance), the documentary features Djokovic\'s wife <strong>Jelena</strong> alongside <strong>Rafael Nadal, Andre Agassi, Pete Sampras,</strong> and <strong>Boris Becker</strong>, and is produced by <strong>Words + Pictures</strong> and <strong>Little Room Films</strong>.',
            whyItMatters: 'Prime Video backing a career-capstone documentary on tennis\' most decorated player extends the platform\'s push into athlete-driven sports content beyond live rights.',
            signalText: 'Prime Video will release its Djokovic documentary on August 20 in 240-plus countries.',
            sourceName: 'Vogue Adria',
            sourceUrl: 'https://vogueadria.com/novak-djokovic-documentary-trailer/',
            publishedDate: '2026-07-14'
          },
          {
            order: 9,
            tag: 'M&A · Legal',
            section: 'entertainment',
            accentText: '$111B',
            headline: 'Writers Guild Sues to Block Paramount-Warner Merger',
            emailSummary: 'The <strong>Writers Guild of America</strong> (West and East) filed a federal lawsuit seeking to block <strong>Paramount</strong>\'s roughly <strong>$111 billion</strong> (including debt) acquisition of <strong>Warner Bros. Discovery</strong>, arguing the combined company would suppress writer wages and cut jobs. The suit follows a separate challenge filed a day earlier by <strong>12 U.S. states</strong> led by California AG <strong>Rob Bonta</strong>. Paramount said the merger would "expand opportunities for writers, not shrink them."',
            whyItMatters: 'A second legal challenge in as many days raises real odds of delaying Paramount\'s target close, with the states\' coalition already seeking an emergency injunction ahead of a possible July 22 closing.',
            signalText: 'The WGA sued to block Paramount\'s roughly $111 billion acquisition of Warner Bros. Discovery.',
            sourceName: 'AP News',
            sourceUrl: 'https://apnews.com/article/paramount-warner-writers-guild-lawsuit-94059525fdc9812acd73ce5092de3fbf',
            publishedDate: '2026-07-14'
          },
          {
            order: 10,
            tag: 'Box Office',
            section: 'entertainment',
            accentText: '$17.6M',
            headline: '\'The Odyssey\' Posts Best 2026 Preview Numbers',
            emailSummary: '<strong>Christopher Nolan</strong>\'s <strong>"The Odyssey"</strong> earned <strong>$17.6 million</strong> in Thursday preview screenings, the best preview number of 2026 so far, edging out <strong>Toy Story 5</strong>\'s <strong>$17.5 million</strong>. Fandango reported the <strong>Universal</strong> film as its top 2026 preseller, with advance ticket sales estimated at <strong>$30-40 million</strong>. Analysts project a <strong>$100 million-plus</strong> domestic opening weekend.',
            whyItMatters: 'A three-hour mythological epic outpacing family-franchise previews shows premium-format ticket demand, not just IP recognition, is now driving opening-weekend box office.',
            signalText: '\'The Odyssey\' earned $17.6 million in Thursday previews, the best of 2026 so far.',
            sourceName: 'Deadline',
            sourceUrl: 'https://deadline.com/2026/07/box-office-the-odyssey-1236993792/',
            publishedDate: '2026-07-17'
          }
        ]
      },

      // WEEK 2
      {
        slug: 'week-2-july-2026',
        issueNumber: '2',
        weekLabel: 'Week 2',
        dateRange: 'July 6–13, 2026',
        publishedDate: '2026-07-13',
        issueTitle: 'Week 2 — July 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Week two of July: Mexico set a new U.S. soccer ratings record, FIFA\'s Infantino floated a 64-team World Cup, Netflix and Disney lined up to bid on the next rights cycle, a Khosla-led group bought the Seahawks for a record $9.6 billion, and Meta yanked an AI image feature within days of talent-agency pushback.',
        shareText: 'Mexico sets a US soccer ratings record, Infantino floats a 64-team World Cup, Khosla buys the Seahawks for $9.6B, Putellas joins London City, TV Azteca files for bankruptcy, and Meta pulls its AI image feature — Week 2 July · Fillip.',
        coreSignal: 'This week showed capital chasing the World Cup\'s gravitational pull from every direction. Streamers are now bidding directly for rights that used to belong to broadcasters, and a record U.S. audience just handed FIFA the leverage to price that bidding war even higher. Meanwhile the NFL set a new ownership record entirely independent of the World Cup, proving franchise valuations keep climbing on their own timeline, and Meta\'s fast reversal on an AI likeness feature showed that talent representation — not regulation — is currently the fastest check on AI\'s reach into entertainment IP.',
        latamAngle: 'Mexico was this week\'s biggest sports storyline. Its Round-of-16 win over England at Estadio Azteca drew 44.8 million U.S. viewers — 23.2 million on Telemundo and 21.7 million on Fox — the most-watched soccer telecast in American history, a number FIFA will use to justify a bigger 2030 media-rights package. That same World Cup cycle carries into 2030, when Gianni Infantino\'s suggestion of a 64-team format would let that tournament\'s South American co-hosts — Uruguay, Argentina, and Paraguay — each stage a full four-team group instead of a single ceremonial match, rather than serve as a symbolic nod to the continent hosting the centenary opener.',
        ecosystemNews: [
          {
            headline: 'Dominik Mysterio and El Grande Americano Unite Before Their Own Match',
            body: 'AAA teased a new chapter in the Dominik Mysterio–El Grande Americano rivalry: despite their pending singles match at Triplemanía, the former Los Gringos Locos 2.0 partners will stand together at Verano de Escándalo (late July) against the newly reformed Los Perros del Mal, led by Daga. Dominik has offered to face whichever member of the stable Daga selects, framing it as "his business is my business" until their own match happens.',
            sourceName: 'Récord',
            sourceUrl: 'https://www.record.com.mx/historia/los-mejores-enemigos-dominik-mysterio-y-el-grande-americano-enfrentaran-a-los-perros-del-mal-en-verano-de-escandalo-2026071204152154251'
          }
        ],
        stories: [
          {
            order: 1,
            tag: 'Ownership · Valuation',
            section: 'sports',
            accentText: '$9.6B',
            headline: 'Vinod Khosla-Led Group Buys Seahawks in $9.6B Sale',
            emailSummary: 'A group led by <strong>Vinod Khosla</strong>, a limited partner in the <strong>San Francisco 49ers</strong>, agreed to buy the <strong>Seattle Seahawks</strong> for <strong>$9.612 billion</strong> — a record price for an NFL franchise. Khosla must relinquish his 49ers stake as part of the deal, and his family will become the Seahawks\' controlling owner pending a league vote in late August. The team has been owned by the estate of Microsoft co-founder <strong>Paul Allen</strong> since his 2018 death.',
            whyItMatters: 'The sale sets a new NFL valuation ceiling and confirms tech wealth is now bidding directly against legacy ownership groups for control of major franchises.',
            signalText: 'A Khosla-led group agreed to buy the Seattle Seahawks for $9.612 billion.',
            sourceName: 'ESPN',
            sourceUrl: 'https://www.espn.com/nfl/story/_/id/49337716/khosla-led-group-agrees-buy-seahawks-sources-say-96-billion',
            publishedDate: '2026-07-11'
          },
          {
            order: 2,
            tag: 'Media Rights · Streaming',
            section: 'sports',
            accentText: '$2B',
            headline: 'Netflix, Disney, YouTube Eye 2030 World Cup US Rights',
            emailSummary: '<strong>Netflix</strong>, <strong>Disney</strong>, and Alphabet\'s <strong>YouTube</strong> are preparing to bid against Fox for U.S. broadcast rights to the <strong>2030 and 2034 World Cups</strong>, with executives budgeting <strong>$1.5–2 billion</strong> per tournament. <strong>Amazon</strong> and <strong>Apple</strong> could also enter the bidding. FIFA is expected to sell English- and Spanish-language U.S. rights as a single bundled package for the first time, a shift from prior cycles including 2026, where Fox paid <strong>$485 million</strong> and Telemundo paid <strong>$600 million</strong> separately.',
            whyItMatters: 'Bundling English and Spanish rights into one package is designed to inflate the final price, and pulling in streaming-native bidders like Netflix and YouTube signals FIFA no longer sees linear broadcasters as its primary buyers.',
            signalText: 'Netflix, Disney, and YouTube are preparing to bid for U.S. World Cup rights.',
            sourceName: 'CNBC',
            sourceUrl: 'https://www.cnbc.com/2026/07/07/fifa-world-cup-media-rights-netflix-disney-youtube.html',
            publishedDate: '2026-07-07'
          },
          {
            order: 3,
            tag: 'Media Rights · Ratings',
            section: 'sports',
            accentText: '44.8M',
            headline: 'Mexico vs. England Sets US Soccer Ratings Record',
            emailSummary: 'The Round-of-16 match between <strong>Mexico</strong> and <strong>England</strong> at Estadio Azteca drew a combined <strong>44.8 million</strong> U.S. viewers — <strong>23.2 million</strong> on Telemundo and <strong>21.7 million</strong> on Fox — surpassing the <strong>U.S.-Belgium</strong> game\'s roughly <strong>42 million</strong> to become the most-watched soccer telecast in U.S. history. Fox\'s audience peaked at <strong>25.7 million</strong> in the match\'s final minutes, with England holding a lead down to 10 men.',
            whyItMatters: 'Back-to-back U.S. ratings records inside one World Cup are the clearest data point FIFA and its media suitors have for justifying a higher price on the next rights cycle.',
            signalText: 'Mexico vs. England drew 44.8 million U.S. viewers, a new soccer TV record.',
            sourceName: 'The Athletic',
            sourceUrl: 'https://www.nytimes.com/athletic/7432616/2026/07/08/england-mexico-world-cup-tv-ratings/',
            publishedDate: '2026-07-08'
          },
          {
            order: 4,
            tag: 'League Expansion',
            section: 'sports',
            accentText: '64 Teams',
            headline: 'Infantino Hints at 64-Team World Cup by 2030',
            emailSummary: 'FIFA president <strong>Gianni Infantino</strong> said expanding the World Cup from <strong>48 to 64 teams</strong> "will definitely be examined and discussed" by relevant committees after this tournament. He called the current 48-team format a "huge success," citing <strong>9 of 10</strong> African teams reaching the knockout stage. The 2030 centenary edition already opens with one match each in <strong>Uruguay, Argentina, and Paraguay</strong>, alongside primary hosts Morocco, Portugal, and Spain.',
            whyItMatters: 'A 64-team format would let each 2030 South American co-host stage a full four-team group instead of a single ceremonial match, meaningfully raising their commercial and hosting stakes.',
            signalText: 'Infantino said FIFA will examine expanding the World Cup to 64 teams.',
            sourceName: 'The Guardian',
            sourceUrl: 'https://www.theguardian.com/football/2026/jul/12/gianni-infantino-expansion-64-team-world-cup-2030-fifa',
            publishedDate: '2026-07-12'
          },
          {
            order: 5,
            tag: 'Investment · Women\'s Sports',
            section: 'sports',
            headline: 'London City Lionesses Sign Ballon d\'Or Winner Putellas',
            emailSummary: '<strong>London City Lionesses</strong>, owned by U.S. businesswoman <strong>Michele Kang</strong>, signed two-time Ballon d\'Or winner <strong>Alexia Putellas</strong> on a free transfer after she left <strong>Barcelona</strong> following 14 years and 38 trophies. The three-year deal, unveiled at a produced event in New York, is believed to make Putellas London City\'s highest-paid player. Kang also owns the <strong>Washington Spirit</strong> and <strong>OL Lyonnes</strong>.',
            whyItMatters: 'Kang landing one of women\'s football\'s biggest names for a club that was in England\'s second tier a year ago shows how far a single owner\'s capital can move a league\'s competitive balance.',
            signalText: 'Michele Kang\'s London City Lionesses signed Ballon d\'Or winner Alexia Putellas.',
            sourceName: 'BBC Sport',
            sourceUrl: 'https://www.bbc.com/sport/football/articles/cvg7wenkklyo',
            publishedDate: '2026-07-08'
          },
          {
            order: 6,
            tag: 'Streaming · Sports Doc',
            section: 'entertainment',
            accentText: '20 Years',
            headline: 'Netflix Sets August Launch Date for \'Mourinho\' Documentary',
            emailSummary: '<strong>Netflix</strong> released a teaser for <strong>\'Mourinho\'</strong>, a documentary on manager <strong>José Mourinho</strong>, confirming a global launch date of <strong>August 11</strong> — the same day Mourinho begins his second spell as <strong>Real Madrid</strong> coach. Filmed over two years, the series covers his run from Porto\'s Champions League win through two Premier Leagues at Chelsea, a Champions League at Inter Milan, and a title at Real Madrid, with interviews including <strong>Alex Ferguson, Didier Drogba,</strong> and <strong>Frank Lampard</strong>.',
            whyItMatters: 'Netflix continuing its Untold sports-doc strand with a manager rather than an athlete shows the streamer sees standalone commercial value in football\'s biggest personalities beyond player-driven stories.',
            signalText: 'Netflix set an August 11 global launch date for its Mourinho documentary.',
            sourceName: 'Deadline',
            sourceUrl: 'https://deadline.com/2026/07/mourinho-teaser-release-date-netflix-1236980599/',
            publishedDate: '2026-07-13'
          },
          {
            order: 7,
            tag: 'Live Events · Production',
            section: 'entertainment',
            accentText: '$100M',
            headline: 'Bieber Joins Madonna, Shakira, BTS for World Cup Halftime',
            emailSummary: '<strong>Justin Bieber</strong> joined <strong>Madonna, Shakira,</strong> and <strong>BTS</strong> as co-headliners of the first-ever <strong>FIFA World Cup Final Halftime Show</strong>, set for July 19 at New York New Jersey Stadium, with <strong>Burna Boy</strong> and conductor <strong>Gustavo Dudamel</strong> also performing. The 11-minute show, produced by <strong>Global Citizen, Live Nation,</strong> and <strong>Done + Dusted</strong> and curated by Coldplay\'s <strong>Chris Martin</strong>, supports the FIFA Global Citizen Education Fund, which has raised over <strong>$50 million</strong> toward a <strong>$100 million</strong> goal.',
            whyItMatters: 'Turning the World Cup final into a Super Bowl-style production with a dedicated fundraising vehicle shows FIFA building a recurring commercial and philanthropic platform around the halftime slot itself, not just the match.',
            signalText: 'FIFA\'s Final Halftime Show will feature Bieber, Madonna, Shakira, and BTS as co-headliners.',
            sourceName: 'FIFA.com',
            sourceUrl: 'https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/justin-bieber-to-co-headline-final-halftime-show-with-madonna-shakira-bts',
            publishedDate: '2026-07-08'
          },
          {
            order: 8,
            tag: 'Box Office',
            section: 'entertainment',
            accentText: '$43M',
            headline: '\'Moana\' Live-Action Remake Bombs With $43M US Opening',
            emailSummary: 'Disney\'s live-action <strong>\'Moana\'</strong> opened to just <strong>$43 million</strong> domestically against a <strong>$250 million</strong> production budget, plus a weak <strong>$52 million</strong> international debut. It ranks among the weakest opening weekends for a Disney live-action remake, alongside 2025\'s <strong>\'Snow White\'</strong> ($42M), and analysts estimate the studio could lose roughly <strong>$100 million</strong> on the film\'s theatrical run.',
            whyItMatters: 'A tentpole this expensive underperforming just 20 months after the billion-dollar animated sequel shows Disney\'s live-action remake formula breaking down when there isn\'t enough time for nostalgia to rebuild.',
            signalText: 'Disney\'s live-action \'Moana\' opened to $43 million against a $250 million budget.',
            sourceName: 'Variety',
            sourceUrl: 'https://variety.com/2026/film/box-office/moana-box-office-opening-weekend-weakest-disney-live-action-remake-1236808979/',
            publishedDate: '2026-07-12'
          },
          {
            order: 9,
            tag: 'Media · Restructuring',
            section: 'entertainment',
            accentText: '$580M',
            headline: 'Mexican Judge Declares TV Azteca in Concurso Mercantil',
            emailSummary: 'A Mexican federal judge, <strong>Tessy del Rocío Covarrubias</strong>, formally declared <strong>TV Azteca</strong> — Mexico\'s second-largest broadcaster — in <strong>concurso mercantil</strong>, opening a <strong>6-month conciliation period</strong> to negotiate with creditors. The broadcaster, owned by <strong>Ricardo Salinas Pliego</strong>, owes more than <strong>23 billion pesos</strong> to creditors domestically and faces a separate U.S. creditor claim exceeding <strong>$580 million</strong>. The company filed voluntarily in March 2026 and says it will continue normal operations under a court-appointed conciliator.',
            whyItMatters: 'Mexico\'s second-biggest broadcaster entering a formal pre-bankruptcy process — while still holding major sports and entertainment content rights — puts real financial risk on one of the country\'s largest media distribution channels.',
            signalText: 'A Mexican judge placed TV Azteca into a 6-month bankruptcy conciliation process.',
            sourceName: 'El País',
            sourceUrl: 'https://elpais.com/mexico/economia/2026-07-07/una-jueza-federal-declara-a-tv-azteca-en-concurso-mercantil.html',
            publishedDate: '2026-07-07'
          },
          {
            order: 10,
            tag: 'AI · IP Rights',
            section: 'entertainment',
            headline: 'Meta Pulls AI Feature After Talent Agency Backlash',
            emailSummary: '<strong>Meta</strong> discontinued its new <strong>Muse Image</strong> AI feature, which let users generate images by @-mentioning any public <strong>Instagram</strong> account, days after backlash over its opt-out (rather than opt-in) consent policy. Talent agency <strong>CAA</strong>, representing clients including <strong>Tom Hanks</strong> and <strong>Meryl Streep</strong>, pressured Meta directly, and <strong>SAG-AFTRA</strong> urged members to opt out before Meta reversed course.',
            whyItMatters: 'Talent representation successfully forcing a platform to reverse an AI likeness feature in days — not months — signals real leverage forming around consent standards for how AI models can use public figures\' images.',
            signalText: 'Meta discontinued its Muse Image AI feature after backlash from CAA and SAG-AFTRA.',
            sourceName: 'Variety',
            sourceUrl: 'https://variety.com/2026/biz/news/meta-suspends-ai-image-instagram-feature-backlash-1236806989/',
            publishedDate: '2026-07-10'
          }
        ]
      },

      // WEEK 1
      {
        slug: 'week-1-july-2026',
        issueNumber: '1',
        weekLabel: 'Week 1',
        dateRange: 'June 29 – July 5, 2026',
        publishedDate: '2026-07-05',
        issueTitle: 'Week 1 — July 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Week one of July: Sky buys ITV in a $2.1B deal to compete with YouTube, Atlético Madrid turns its stadium into a concert venue with Live Nation, an AI \'actor\' lands her first feature film, and capital keeps pricing sports leagues before they\'ve proven anything — a $50M pre-launch franchise sale for PJL, a $100M raise for lacrosse ahead of the Olympics, and Liga F\'s assembly formally ratifying Pau Gasol\'s €55M bet.',
        shareText: 'Sky buys ITV for $2.1B, Atlético Madrid signs a 10-year Live Nation stadium deal, an AI actor gets her first movie, PJL sells a $50M franchise pre-launch, and Liga F ratifies Gasol\'s €55M bet — Week 1 July · Fillip.',
        coreSignal: 'This week, capital priced ownership before proof and infrastructure before demand. PJL sold its first franchise for $50 million before playing a match; the Premier Lacrosse League raised $100 million nine months before lacrosse even returns to the Olympics; Liga F\'s assembly formally ratified Pau Gasol\'s €55 million bet on a still-young league. At the other end, the institutions that already have scale are trading pieces of it away: Sky bought ITV to compete with YouTube\'s viewing share, and Atlético Madrid turned its stadium into a concert hall because ticket revenue alone no longer justifies the real estate.',
        latamAngle: 'Latin America\'s 2026 kept compounding this week. In Brazil, Casimiro Miguel\'s CazéTV — fresh off setting a live-streaming record during the World Cup group stage — secured free, open rights to broadcast Euro 2028, extending its rights-acquisition streak into Europe\'s next major tournament. In Mexico, 23-year-old Isaac del Toro became the first Mexican rider to win a Tour de France stage in 37 years, a milestone he tied directly to that night\'s World Cup quarterfinal: "We have eleven footballers who have to advance tonight." The same week Mexico hosts the World Cup, its athletes and Brazil\'s media companies are the ones making the highlight reel.',
        ecosystemNews: [
          {
            headline: 'Tsubasa Ramen Brings a Supercampeones Pop-Up to Mexico City',
            body: 'Japanese chef Yuta — who also runs Ebisumaru Ramen in Guadalajara and Querétaro — opened Tsubasa Ramen, an officially licensed Captain Tsubasa (Supercampeones) pop-up in Mexico City\'s Colonia Del Valle. The limited-run spot leans into a locker-room theme, serving gyozas, takoyaki, and soccer-jersey-shaped steamed buns alongside character-named drinks like Tsubasa Blue and Wakabayashi Red. Open Tuesday–Sunday, 1–7 PM, with no confirmed closing date.',
            sourceName: 'CDMX Secreta',
            sourceUrl: 'https://cdmxsecreta.com/restaurante-tematico-supercampeones-cdmx/'
          }
        ],
        stories: [
          {
            order: 1,
            tag: 'Investment · Women\'s Sports',
            section: 'sports',
            accentText: '€55M',
            headline: 'Liga F Ratifies Gasol\'s €55M Investment in Assembly Vote',
            emailSummary: '<strong>Liga F</strong>\'s General Assembly voted by a two-thirds supermajority to ratify a <strong>€55 million</strong> investment from <strong>Pau Gasol</strong>\'s <strong>Gasol16 Ventures</strong>, in partnership with <strong>Fortified Partners</strong> — the largest private investment ever made in a women\'s football league. Funds will be disbursed over the next <strong>four seasons</strong> to fund commercial and operational development. The league closed its most recent fiscal year with <strong>€25.8 million</strong> in revenue and audience growth of <strong>11.2% year-over-year</strong> to <strong>7.5 million viewers</strong>.',
            whyItMatters: 'A binding assembly vote — not just a proposal — confirms institutional investors now treat Liga F as a standalone commercial asset, with Gasol explicitly framing the bet as data-driven rather than symbolic.',
            signalText: 'Liga F\'s General Assembly ratified a €55 million investment from Pau Gasol\'s Gasol16 Ventures.',
            sourceName: 'Just Women\'s Sports',
            sourceUrl: 'https://justwomenssports.com/reads/liga-f-pau-gasol-55-million-womens-soccer-investment-deal/',
            publishedDate: '2026-07-02'
          },
          {
            order: 2,
            tag: 'Live Events · Expansion',
            section: 'sports',
            accentText: '$50M',
            headline: 'PJL Sells First Franchise for $50M Before Launch',
            emailSummary: '<strong>Premier Jumping League</strong> (PJL), the Frank McCourt-backed global show-jumping league launching in <strong>April 2027</strong>, sold its first franchise for <strong>$50 million</strong> to U.S. investor <strong>Jason McCarthy</strong>, who will own the <strong>McCarthy Jumping Team</strong>. PJL is structured as a <strong>16-team league</strong> competing across <strong>14 international venues</strong> and guarantees a <strong>$300 million</strong> total prize pot. The league has signed world No. 1 rider <strong>Scott Brash</strong> and partnered with <strong>Box to Box Films</strong>, the production company behind F1\'s <strong>Drive to Survive</strong>.',
            whyItMatters: 'Selling a $50 million franchise before a single match has been played sets a valuation floor for a sport with no prior institutional ownership structure, and signals investors are pricing scarcity ahead of proof of concept.',
            signalText: 'PJL sold its first franchise for $50 million ahead of its April 2027 launch.',
            sourceName: 'Sportcal',
            sourceUrl: 'https://www.sportcal.com/news/mccourt-based-pjl-sells-first-franchise-for-50m-ahead-of-launch/',
            publishedDate: '2026-06-29'
          },
          {
            order: 3,
            tag: 'Investment · Sports',
            section: 'sports',
            accentText: '$100M',
            headline: 'Premier Lacrosse League Raises $100M Ahead of Olympics',
            emailSummary: '<strong>Premier Lacrosse League</strong> and <strong>Women\'s Lacrosse League</strong> raised a <strong>$100 million Series E</strong> led by <strong>Ares</strong> funds and <strong>Joe Tsai</strong>, with additional backing from <strong>ESPN</strong>, <strong>David Blitzer\'s Bolt Ventures</strong>, and actors <strong>Glen Powell</strong> and <strong>Rob McElhenney</strong>. The raise is timed to lacrosse\'s return to the Olympics at <strong>LA 2028</strong> for the first time since 1908. PLL plans to pause its <strong>2028 season</strong> for two weeks to align with the Games, betting on a global viewership surge.',
            whyItMatters: 'A $100M raise timed to a single Olympic cycle shows investors treating a rare Games return as a one-time audience-expansion event worth funding ahead of any proof it converts to viewership.',
            signalText: 'Premier Lacrosse League raised a $100 million Series E led by Ares and Joe Tsai.',
            sourceName: 'Yahoo Sports',
            sourceUrl: 'https://sports.yahoo.com/olympics/article/premier-lacrosse-league-lands-100-million-to-chase-olympic-moment-100000231.html',
            publishedDate: '2026-06-30'
          },
          {
            order: 4,
            tag: 'Investment · Basketball',
            section: 'sports',
            accentText: '$4.86B',
            headline: 'Blue Owl Capital Eyes Minority Stake in Cavaliers',
            emailSummary: '<strong>Blue Owl Capital</strong> is in advanced talks to acquire a minority stake — reportedly in the <strong>5% to 10%</strong> range — in the <strong>Cleveland Cavaliers</strong>, according to Bloomberg. The investment would run through Blue Owl\'s <strong>Dyal HomeCourt Partners</strong> fund, which already holds minority stakes in the <strong>Atlanta Hawks</strong>, <strong>Sacramento Kings</strong>, and <strong>Minnesota Timberwolves</strong>. <strong>Sportico</strong> values the Cavaliers at <strong>$4.86 billion</strong>, ranking 16th among NBA franchises. Both Blue Owl and the Cavaliers declined to comment.',
            whyItMatters: 'A fourth NBA minority stake for the same PE fund confirms institutional capital is building a repeatable ownership playbook across franchises rather than making one-off bets.',
            signalText: 'Blue Owl Capital is in advanced talks for a minority stake in the Cleveland Cavaliers.',
            sourceName: 'Yahoo Finance',
            sourceUrl: 'https://finance.yahoo.com/markets/stocks/articles/blue-owl-capital-eyes-minority-183216121.html',
            publishedDate: '2026-06-29'
          },
          {
            order: 5,
            tag: 'Media Rights · Streaming',
            section: 'sports',
            headline: 'CazéTV Secures Free Euro 2028 Rights in Brazil',
            emailSummary: '<strong>CazéTV</strong>, Brazilian creator <strong>Casimiro Miguel</strong>\'s YouTube channel, secured rights to broadcast all <strong>UEFA Euro 2028</strong> matches free and in the open across Brazil, extending its rights-acquisition streak beyond the 2026 World Cup. The deal follows a parallel agreement giving CazéTV free-to-air rights to Spain\'s <strong>LaLiga EA Sports</strong> matches in Brazil through <strong>2032</strong>. Financial terms were not disclosed. UEFA cited CazéTV\'s ability to attract younger audiences and experiment with new distribution formats.',
            whyItMatters: 'A creator channel adding Europe\'s top international tournament to its rights portfolio just weeks after setting a World Cup streaming record confirms CazéTV is now negotiating as a primary broadcaster, not an alternative one.',
            signalText: 'CazéTV secured free broadcast rights to all UEFA Euro 2028 matches in Brazil.',
            sourceName: '2Playbook',
            sourceUrl: 'https://www.2playbook.com/media/cazetv-sigue-sumando-torneos-su-canal-youtube-emitira-euro-2028-en-brasil_22872_102.html',
            publishedDate: '2026-07-03'
          },
          {
            order: 6,
            tag: 'Sports Business · Cycling',
            section: 'sports',
            accentText: '37 years',
            headline: 'Isaac del Toro Wins Tour de France Stage',
            emailSummary: '<strong>Isaac del Toro</strong>, a 23-year-old from <strong>Ensenada, Mexico</strong> riding for <strong>UAE Team Emirates</strong>, won <strong>Stage 2</strong> of the 2026 Tour de France on the Montjuïc circuit in Barcelona — the first stage win by a Mexican rider in <strong>37 years</strong>, since Raúl Alcalá in 1989–1990. Teammate <strong>Tadej Pogačar</strong> eased off to let Del Toro cross first; Del Toro sits <strong>fourth overall</strong>, 16 seconds behind race leader <strong>Jonas Vingegaard</strong>. Del Toro tied the win to that night\'s World Cup quarterfinal for host nation Mexico: "We have eleven footballers who have to advance tonight."',
            whyItMatters: 'A rider from a country with almost no cycling infrastructure winning a Tour de France stage during the same year Mexico hosts the World Cup gives Mexican audiences and sponsors a second global sport to rally around.',
            signalText: 'Isaac del Toro became the first Mexican rider to win a Tour de France stage in 37 years.',
            sourceName: 'El Financiero',
            sourceUrl: 'https://www.elfinanciero.com.mx/deportes/2026/07/05/isaac-del-toro-gana-la-segunda-etapa-del-tour-de-francia/',
            publishedDate: '2026-07-05'
          },
          {
            order: 7,
            tag: 'Entertainment · Live Events',
            section: 'entertainment',
            accentText: '€1M/show',
            headline: 'Atlético Madrid Signs 10-Year Live Nation Concert Deal',
            emailSummary: '<strong>Atlético Madrid</strong> agreed a <strong>10-year</strong> strategic partnership with <strong>Live Nation</strong> to stage <strong>15 to 20 concerts annually</strong> at its <strong>Metropolitano</strong> stadium during the off-season, with an option to extend. Atlético is expected to net up to <strong>€1 million</strong> in revenue per concert, plus additional income from selling tickets directly via its existing partnership with <strong>Fever</strong>. The deal builds on an earlier joint venture with Live Nation and <strong>Oak View Group</strong> to build a <strong>€400 million</strong>, 20,000-capacity indoor arena next to the stadium, modeled on Manchester\'s Co-op Live. <strong>Bad Bunny</strong> sold out 10 consecutive shows at the Metropolitano in May and June, drawing over <strong>560,000</strong> fans.',
            whyItMatters: 'Atlético is monetizing stadium downtime as a second revenue line just as crosstown rival Real Madrid\'s own concert plans at the Bernabéu remain tied up in a noise-pollution legal dispute — turning a regulatory weakness for one club into a structural advantage for the other.',
            signalText: 'Atlético Madrid signed a 10-year deal with Live Nation to stage concerts at its stadium.',
            sourceName: 'The Athletic',
            sourceUrl: 'https://www.nytimes.com/athletic/7416418/2026/07/02/atletico-madrid-stadium-metropolitano-concerts/',
            publishedDate: '2026-07-02'
          },
          {
            order: 8,
            tag: 'Entertainment · M&A',
            section: 'entertainment',
            accentText: '$2.1B',
            headline: 'Sky Acquires ITV Network in $2.1B UK Deal',
            emailSummary: '<strong>Sky</strong> agreed to acquire <strong>ITV</strong>\'s television network operations for <strong>£1.6 billion ($2.1 billion)</strong>, paying <strong>£1.2 billion</strong> upfront and another <strong>£200 million</strong> in 2028 contingent on ad-revenue targets. <strong>ITV Studios</strong>, the production arm behind <strong>Love Island</strong> and <strong>Coronation Street</strong>, is excluded from the deal and remains independently listed, though Sky struck a <strong>£2.1 billion</strong> output deal with it through <strong>2032</strong>. Sky and ITV will sit under <strong>NBCUniversal</strong>, which Comcast is spinning out as a standalone company. Combined, Sky and ITV hold a <strong>17.7%</strong> UK viewing share, just behind YouTube\'s <strong>18.6%</strong>.',
            whyItMatters: 'Sky absorbing ITV\'s network in the same week as the Comcast-NBCUniversal spinoff shows legacy UK broadcasters consolidating specifically to compete with YouTube\'s viewing share, not with each other.',
            signalText: 'Sky agreed to acquire ITV\'s television network operations for £1.6 billion ($2.1 billion).',
            sourceName: 'Deadline',
            sourceUrl: 'https://deadline.com/2026/07/sky-acquires-itv-love-island-1236973761/',
            publishedDate: '2026-07-05'
          },
          {
            order: 9,
            tag: 'IP · AI',
            section: 'entertainment',
            headline: 'AI Actor Tilly Norwood to Lead Film \'Misaligned\'',
            emailSummary: '<strong>Particle6</strong>, the AI studio behind AI \'actor\' <strong>Tilly Norwood</strong>, announced her feature film debut in <strong>\'Misaligned,\'</strong> a comedy-drama set in the \'Tillyverse\' billed as a coming-of-age story \'infused with existential AI chaos.\' The film is a hybrid production using traditional directors, writers, and editors alongside AI specialists. Founder <strong>Eline van der Velden</strong> said the goal is proving \'AI can support premium narrative filmmaking, but only with substantial amounts of human craft.\' The announcement follows the backlash Norwood triggered in late 2025 after agency WME publicly declined to represent her, stating: \'We represent humans.\'',
            whyItMatters: 'Moving from a talent-representation controversy to an actual feature greenlight tests whether audiences and distributors will treat an AI-generated performer as commercially viable content, not just an industry flashpoint.',
            signalText: 'Particle6 announced Tilly Norwood, an AI \'actor,\' will lead the feature film \'Misaligned.\'',
            sourceName: 'Variety',
            sourceUrl: 'https://variety.com/2026/film/global/ai-actor-tilly-norwood-movie-debut-misaligned-1236802325/',
            publishedDate: '2026-07-02'
          }
        ]
      }

    ]
  },

  // JUNE 2026
  {
    slug: 'june-2026',
    isCurrent: false,
    monthLabel: 'June 2026',
    editionTag: 'Sports · Entertainment · IP · Capital',
    publishedDate: '2026-06-29',
    dateRange: 'May 30 – June 29, 2026',
    introLine: 'Weeks 1–4 of June: Napoli rejects a €2B bid, Ramos\'s Sevilla deal collapses, Dončić buys into NBA Europe, Curry signs $400M with Li-Ning, UMG rejects Ackman\'s $64B offer, Backrooms crosses $212M for A24; Mahomes becomes the first $500M NFL player, Fox acquires Roku for $25B, the Knicks\' first title in 53 years breaks every Fanatics record, UFC holds its first White House event, Liga MX eyes the stock exchange at $13B, Soy Frankelda reaches Netflix; iShowSpeed draws 9.2M for a live World Cup stream, Big3 agrees to go public at $290M, Pau Gasol bids €55M for Liga F\'s commercial rights, Toy Story 5 opens to $312M globally; then Comcast spins off NBCUniversal, Ari Emanuel enters exclusive $6B talks for ATG\'s 70 theaters, CazéTV draws 17.8M on YouTube to reset the World Cup broadcast map, Google embeds DeepMind at A24\'s AI lab, Karim Lopez becomes Mexico\'s first NBA first-rounder, and Michael surpasses Oppenheimer as the highest-grossing biopic in history.',
    issues: [

      // WEEK 4
      {
        slug: 'week-4-june-2026',
        issueNumber: '4',
        weekLabel: 'Week 4',
        dateRange: 'June 22–29, 2026',
        publishedDate: '2026-06-29',
        issueTitle: 'Week 4 — June 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Week four of June: Comcast spins off NBCUniversal and Sky, Ari Emanuel enters exclusive $6B talks to acquire theater group ATG, CazéTV draws 17.8 million viewers on YouTube to set the world live streaming record, Google embeds DeepMind researchers at A24\'s AI lab, Sony puts $100M into Cosm\'s dome venues, Karim Lopez becomes Mexico\'s first NBA first-round pick, Apple makes the Austrian GP free to grow its U.S. F1 audience, Meta begins building a prediction market app with Llama AI, and Michael surpasses Oppenheimer to become the highest-grossing biopic in history.',
        shareText: 'Comcast spins off NBCUniversal, Ari Emanuel in $6B talks for ATG\'s 70 theaters, CazéTV draws 17.8M on YouTube, Google puts $75M in A24\'s AI lab, Karim Lopez is Mexico\'s first NBA first-rounder, Michael surpasses Oppenheimer — Week 4 June · Fillip.',
        coreSignal: 'This week, Comcast confirmed what the market has suspected for years: owning both the pipe and the content no longer works. The 2011 bet that combining NBCUniversal with broadband infrastructure would create lasting advantage is being unwound in a single year. The same logic runs through every other deal. Ari Emanuel is not licensing theaters — he is buying the building. Sony is not licensing Cosm — it is buying the dome. Google is not licensing A24\'s library — it is embedding researchers inside the studio. The vertical integration thesis is being rebuilt from scratch, this time with live experience and creative infrastructure at the center instead of distribution.',
        latamAngle: 'Two stories this week shared a common signal: Latin American protagonists rewriting records in North American sports institutions. In Brazil, Casimiro Miguel\'s CazéTV drew 17.8 million simultaneous viewers for Brazil\'s World Cup match against Scotland — more than double the previous YouTube live record of approximately 8 million, set during India\'s moon landing in 2023. In Mexico, 19-year-old Karim Lopez from Hermosillo became the first Mexican-born player selected in the NBA draft\'s first round — picked 21st overall, then traded to Memphis. Both firsts arrived during the same World Cup week, in the same year Liga MX announced a $13 billion stock listing. The commercial weight of the Latin American sports market is no longer a projection.',
        ecosystemNews: [
          {
            headline: 'El Grande Americano Mask Auction Closes at $50,035 for Dr. Sonrisas Foundation',
            body: 'The mask from Ludwig Kaiser\'s victory over Chad Gable\'s Original Grande Americano at AAA\'s Noche de los Grandes sold for $50,035 on Fanatics. Kaiser confirmed the result on Instagram: \'What an incredible result! $50,035 USD. Thank you so much for every single bid.\' One hundred percent of proceeds benefit the Dr. Sonrisas Foundation, which supports Mexican children with critical illnesses. Kaiser has since returned to AAA programming on FOX Latin America, where he was attacked by the revived Perros del Mal.',
            sourceName: 'Yahoo Sports',
            sourceUrl: 'https://sports.yahoo.com/articles/wwe-el-grande-americano-match-185238503.html'
          },
          {
            headline: 'AAA Takes the Ring at FIFA World Cup Fan Fest in Mexico City on July 1',
            body: 'AAA will present a wrestling exhibition at the FIFA Fan Fest in Mexico City on July 1 at 12:00 PM, with La Parka, Psycho Clown, Aerostar, and La Hiedra performing inside a dedicated ring at the venue. The exhibition precedes live broadcasts of three Round of 16 matches — England vs. Democratic Republic of Congo, Belgium vs. Senegal, and United States vs. Bosnia-Herzegovina — on the Fan Fest screens. Mexico City is using the event to showcase the country\'s sporting and cultural traditions as a central World Cup host city.',
            sourceName: 'Record MX',
            sourceUrl: 'https://www.record.com.mx/historia/aaa-llevara-la-lucha-libre-al-fan-fest-del-mundial-2026-en-la-ciudad-de-mexico-2026062913443902483'
          }
        ],
        stories: [
          {
            order: 1,
            tag: 'Media Rights · Streaming',
            section: 'sports',
            accentText: '17.8M viewers',
            headline: 'CazéTV Sets YouTube Live Record with 17.8M World Cup Viewers',
            emailSummary: 'Brazilian creator <strong>Casimiro Miguel</strong>\'s channel <strong>CazéTV</strong> peaked at <strong>17.8 million simultaneous viewers</strong> during the Brazil vs. Scotland World Cup match on YouTube — setting a new world record for live streaming on the platform, surpassing the previous record of approximately <strong>8 million viewers</strong> set during India\'s 2023 moon landing. CazéTV is the only broadcaster streaming all <strong>104 World Cup matches live</strong> and free on YouTube. The channel crossed <strong>35 million subscribers</strong> during the same broadcast. Viewer counts scaled across Brazil\'s group stage: <strong>12.7 million</strong> for Brazil vs. Morocco, <strong>16.1 million</strong> for Brazil vs. Haiti, then <strong>17.8 million</strong> for Brazil vs. Scotland.',
            whyItMatters: 'A Brazilian creator channel surpassing any prior YouTube live record — including major national broadcast moments — at the world\'s largest sporting event confirms the creator distribution model is not an alternative to broadcast; it is now the primary channel for sports consumption in Brazil.',
            signalText: 'CazéTV peaked at 17.8 million simultaneous YouTube viewers during Brazil\'s World Cup match against Scotland, setting a new world live streaming record.',
            sourceName: 'Rio Times',
            sourceUrl: 'https://www.riotimesonline.com/cazetv-world-cup-youtube-streaming-record-brazil-2026/',
            publishedDate: '2026-06-25'
          },
          {
            order: 2,
            tag: 'Media Rights · F1',
            section: 'sports',
            accentText: '$150M/year',
            headline: 'Apple Opens Austrian GP Free on Apple TV to Build U.S. F1 Audience',
            emailSummary: '<strong>Apple</strong> made the full <strong>Austrian Grand Prix</strong> weekend — including practice, qualifying, and the race — free to access on <strong>Apple TV</strong> for any U.S. viewer with an <strong>Apple ID</strong>. Apple acquired exclusive U.S. Formula 1 broadcasting rights at the start of 2026 for a reported <strong>$150 million per year</strong>. The free-access strategy follows Apple\'s earlier simulcast of the <strong>Canadian GP with Netflix</strong>, plus screenings staged at Times Square billboards and IMAX cinemas. Apple claims viewership comparable to F1\'s final <strong>ESPN year</strong> (1.32 million average viewers per race) but has not released specific 2026 numbers.',
            whyItMatters: 'Apple is treating individual F1 races as subscriber acquisition events — making them free to convert casual fans into Apple ID holders and, eventually, paying subscribers before the season tightens into races they will pay to watch.',
            signalText: 'Apple made the full Austrian Grand Prix weekend free on Apple TV for U.S. viewers with an Apple ID.',
            sourceName: 'SportsPro',
            sourceUrl: 'https://www.sportspro.com/news/broadcast-ott/apple-streaming-austrian-gp-free-f1/',
            publishedDate: '2026-06-19'
          },
          {
            order: 3,
            tag: 'Sports Business · NBA',
            section: 'sports',
            accentText: 'Pick No. 21',
            headline: 'Karim Lopez Becomes NBA\'s First Mexico-Born First-Round Draft Pick',
            emailSummary: '<strong>Karim Lopez</strong>, a 19-year-old forward born in <strong>Hermosillo, Mexico</strong>, was selected <strong>21st overall</strong> by the <strong>Detroit Pistons</strong> in the 2026 NBA Draft and immediately traded to the <strong>Memphis Grizzlies</strong> — becoming the first player born in Mexico to be selected in the NBA draft\'s first round. Lopez stands 6-foot-8 with a near-<strong>7-foot wingspan</strong> and a <strong>38-inch max vertical leap</strong>, and averaged <strong>11.9 points</strong> and <strong>6.1 rebounds</strong> per game with the <strong>New Zealand Breakers</strong> in the Australian NBL. <strong>Eduardo Najera</strong>, selected 38th overall in 2000, was the only prior Mexican-born player drafted in NBA history.',
            whyItMatters: 'Mexico\'s first first-round NBA pick — arriving during World Cup year as Liga MX explores a stock exchange listing — is the clearest signal yet that Mexican athletes are reaching the top of the NBA talent market, with direct commercial implications for the league\'s fastest-growing international audience.',
            signalText: 'Karim Lopez, born in Hermosillo, Mexico, was selected 21st overall and traded to the Memphis Grizzlies, becoming the NBA\'s first Mexico-born first-round pick.',
            sourceName: 'ESPN',
            sourceUrl: 'https://www.espn.com/nba/story/_/id/49161309/lopez-becomes-nba-1st-mexico-born-1st-rounder-traded-grizzlies',
            publishedDate: '2026-06-23'
          },
          {
            order: 4,
            tag: 'Technology · Prediction Markets',
            section: 'sports',
            accentText: '3B+ daily users',
            headline: 'Meta Builds AI Prediction Market App Arena to Rival Kalshi and Polymarket',
            emailSummary: '<strong>Meta</strong> CEO <strong>Mark Zuckerberg</strong> has directed a team to build a standalone prediction market app called <strong>Arena</strong>, according to internal documents obtained by <strong>NPR</strong>. The app uses Meta\'s <strong>Llama</strong> large language model to auto-generate questions from trending topics, personalize market recommendations, and resolve markets in <strong>near real-time</strong>. Users receive a <strong>daily virtual allotment of play money</strong> — no real wagers — while Meta navigates more than <strong>30 pending legal challenges</strong> against the prediction market industry and awaits regulatory clarity from the <strong>CFTC</strong>. The app, internally codenamed <strong>\'Antwerp\'</strong> and <strong>\'FBForecast,\'</strong> has no public launch date. More than <strong>3 billion people</strong> use at least one Meta app daily; a prior attempt, <strong>Forecast</strong> (2020–22), was shut down due to the cost of manual question curation — the new app solves that problem with AI.',
            whyItMatters: 'Meta entering prediction markets — even with play money — brings 3 billion daily users into a sector projected to reach $1 trillion. The play-money-first structure is regulatory positioning: building a user base and interface before real-money licensing is cleared.',
            signalText: 'Meta began building a standalone prediction market app called Arena, using its Llama AI to auto-generate and resolve markets in near real-time.',
            sourceName: 'NPR',
            sourceUrl: 'https://www.npr.org/2026/06/24/nx-s1-5869486/meta-prediction-market-app-ai',
            publishedDate: '2026-06-24'
          },
          {
            order: 5,
            tag: 'Entertainment · M&A',
            section: 'entertainment',
            headline: 'Comcast Spins Off NBCUniversal and Sky Into a Separate Public Company',
            emailSummary: '<strong>Comcast</strong> announced it will spin off <strong>NBCUniversal</strong> into an independent publicly traded company, separating its media and entertainment assets from its broadband, cable, and wireless business. The new entity will include <strong>Universal Pictures</strong>, the <strong>NBC</strong> and <strong>Telemundo</strong> broadcast networks, <strong>NBC News</strong>, <strong>Peacock</strong>, <strong>Bravo</strong>, a theme parks division, and <strong>Sky</strong> — the British TV broadcaster Comcast acquired in 2018. <strong>Mike Cavanagh</strong> will lead the new entity; Comcast retains up to a <strong>19.9% stake</strong> for up to one year post-separation. <strong>Comcast shares rose nearly 10%</strong> on the announcement. The spinoff is expected to complete in approximately one year and follows Comcast\'s 2024 separation of <strong>CNBC</strong> and <strong>MSNBC</strong> into a separate company called <strong>Versant</strong>.',
            whyItMatters: 'The Comcast-NBCUniversal split reverses the content-plus-distribution thesis of the 2011 merger — confirming that vertical integration between pipe and content no longer produces the synergies that justified it, as Paramount-WBD ($110B), Versant, and now this spinoff all dismantle the same structure from different starting points.',
            signalText: 'Comcast announced it will spin off NBCUniversal and Sky into a separate publicly traded company within approximately one year.',
            sourceName: 'NBC News',
            sourceUrl: 'https://www.nbcnews.com/business/business-news/comcast-spinoff-nbcuniversal-sky-split-two-companies-rcna352188',
            publishedDate: '2026-06-29'
          },
          {
            order: 6,
            tag: 'Live Events · M&A',
            section: 'entertainment',
            accentText: '$6B',
            headline: 'Ari Emanuel Enters Exclusive $6B Talks to Buy Theater Group ATG',
            emailSummary: '<strong>Ari Emanuel</strong>\'s media group <strong>Mari</strong> entered exclusive talks to acquire <strong>ATG Entertainment</strong> — owner of approximately <strong>70 venues</strong> across the UK, US, and Europe — from private equity firm <strong>Providence</strong> in a deal valued at approximately <strong>£4.5 billion ($6 billion)</strong>. ATG\'s portfolio includes London\'s <strong>Lyceum Theatre</strong> (The Lion King), the <strong>Savoy Theatre</strong> (Paddington the Musical), and New York\'s <strong>Lyric Theatre</strong> (Harry Potter and the Cursed Child). ATG posted <strong>£160.9 million in operating profit</strong> in the year to March 2025, recovered from pandemic closures. Providence originally acquired ATG for <strong>£350 million in 2013</strong>. Mari launched with <strong>$2 billion in equity</strong> backed by <strong>Apollo</strong>, <strong>RedBird Capital</strong>, and <strong>Qatar Investment Authority</strong>, and has already invested in the Frieze art fair, London\'s Winter Wonderland, and the Miami Open. A deal could close within a month.',
            whyItMatters: 'ATG is the largest commercial theater group in the world. An Emanuel acquisition would give Mari — already holding Frieze, Winter Wonderland, and the Miami Open — direct control over the full live entertainment stack, from tennis and art fairs to the West End and Broadway.',
            signalText: 'Ari Emanuel\'s Mari Group entered exclusive talks to acquire theater group ATG, owner of approximately 70 venues, for $6 billion.',
            sourceName: 'Financial Times',
            sourceUrl: 'https://www.ft.com/content/6bedcfad-decc-4dec-baf5-afcb906c2e5e',
            publishedDate: '2026-06-23'
          },
          {
            order: 7,
            tag: 'IP · AI',
            section: 'entertainment',
            accentText: '$75M',
            headline: 'Google Invests $75M in A24 to Develop AI Filmmaking Tools with DeepMind',
            emailSummary: '<strong>Google</strong> invested approximately <strong>$75 million</strong> in <strong>A24</strong>, with <strong>DeepMind</strong> researchers embedded at <strong>A24 Labs</strong> to co-develop AI filmmaking tools — including <strong>AI-generated storyboards</strong>. The partnership explicitly avoids prompted-generation AI; tools are designed to preserve creative control, not replace it. Google gains no access to A24\'s content library or data. <strong>Scott Belsky</strong> leads the A24 Labs side; <strong>Eli Collins</strong>, DeepMind VP of Product, said the goal is getting technology \'into the hands of the best minds in the field.\' The deal follows similar Hollywood-AI collaborations with Lionsgate and Runway AI, and <strong>Netflix\'s earlier acquisition</strong> of Ben Affleck\'s InterPositive startup.',
            whyItMatters: 'Google is not licensing A24\'s library — it is embedding DeepMind researchers inside the studio to build tools the industry cannot yet see. The explicit rejection of prompted-generation AI is a commercial signal: tools that assist rather than replace are the only version Hollywood will adopt at scale.',
            signalText: 'Google invested approximately $75 million in A24, with DeepMind researchers embedded at A24 Labs to build AI filmmaking tools.',
            sourceName: 'Variety',
            sourceUrl: 'https://variety.com/2026/film/news/google-a24-ai-filmmaking-tools-1236787297/',
            publishedDate: '2026-06-22'
          },
          {
            order: 8,
            tag: 'Entertainment · Live Events',
            section: 'entertainment',
            accentText: '$100M',
            headline: 'Sony Pictures Invests $100M in Cosm to Deploy IP in Dome Venues',
            emailSummary: '<strong>Sony Pictures Entertainment</strong> invested <strong>$100 million</strong> in <strong>Cosm</strong> through a <strong>Series C funding round</strong>, acquiring a minority ownership stake. Cosm operates immersive dome venues — <strong>87-foot structures with 12K LED displays</strong> — currently in <strong>Los Angeles</strong>, <strong>Dallas</strong>, and <strong>Atlanta</strong>, with upcoming locations in <strong>Detroit</strong> and <strong>Cleveland</strong>. Sony CEO and Chairman <strong>Ravi Ahuja</strong> joins Cosm\'s board. The studio plans to screen its own franchises — including <strong>Spider-Man</strong>, <strong>Ghostbusters</strong>, and anime titles — in the dome format, with announcements expected before year-end. Cosm already holds partnerships with the <strong>NFL, NBA, WWE, NBC Sports, ESPN, and CBS Sports</strong>. The $100 million will fund domestic and international venue expansion.',
            whyItMatters: 'Sony is not just a content licensor here — it is a minority owner of the physical infrastructure that screens its IP, giving it a direct stake in how revenue is split at the venue level. As traditional theaters face structural pressure, studios investing in alternative exhibition formats is the opening move of a new exhibition model.',
            signalText: 'Sony Pictures invested $100 million in Cosm, acquiring a minority stake in the dome venue operator and planning to screen its own franchises inside the shared-reality venues.',
            sourceName: 'Variety',
            sourceUrl: 'https://variety.com/2026/biz/news/sony-pictures-100-million-cosm-shared-reality-venue-owner-1236789422/',
            publishedDate: '2026-06-24'
          },
          {
            order: 9,
            tag: 'Entertainment · Box Office',
            section: 'entertainment',
            accentText: '$977M',
            headline: 'Michael Biopic Surpasses Oppenheimer as Highest-Grossing Biopic in History',
            emailSummary: '<strong>Michael</strong>, the Lionsgate biopic of <strong>Michael Jackson</strong> directed by <strong>Antoine Fuqua</strong> and starring <strong>Jaafar Jackson</strong>, crossed <strong>$977.4 million globally</strong> — surpassing <strong>Oppenheimer\'s</strong> final gross of <strong>$975.8 million</strong> by approximately <strong>$1.6 million</strong> to become the <strong>highest-grossing biopic in cinema history</strong>. The film stands at <strong>$370.2 million domestic</strong> and <strong>$607.2 million international</strong>, projected to cross <strong>$1 billion</strong> — the second film to reach that milestone in 2026 after Universal\'s Super Mario Galaxy Movie. Michael also holds the record as the <strong>highest-grossing musical biopic</strong>, surpassing Bohemian Rhapsody ($911 million). Oppenheimer earned its gross with seven Academy Award wins including Best Picture and Best Director.',
            whyItMatters: 'A contested biopic clearing Oppenheimer\'s Oscar-boosted total on pure audience demand confirms that estate-approved catalogue IP with a built-in global fan base is the most durable commercial vehicle in the studio system — regardless of subject controversy.',
            signalText: 'Michael crossed $977.4 million globally, surpassing Oppenheimer\'s $975.8 million to become the highest-grossing biopic in cinema history.',
            sourceName: 'Deadline',
            sourceUrl: 'https://deadline.com/2026/06/box-office-michael-oppenheimer-1236969255/',
            publishedDate: '2026-06-28'
          }
        ]
      },

      // WEEK 3
      {
        slug: 'week-3-june-2026',
        issueNumber: '3',
        weekLabel: 'Week 3',
        dateRange: 'June 16–22, 2026',
        publishedDate: '2026-06-22',
        issueTitle: 'Week 3 — June 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Week three of June: Big3 agrees to go public at $290M, iShowSpeed draws 9.2 million viewers on a live World Cup stream, L Catterton moves on HYROX, Pau Gasol bids €55M to run Liga F\'s commercial rights, the NBA Finals peak at 33 million viewers and reset ABC\'s ad pricing, Panini brings all 72 EFL clubs to U.S. retail, Toy Story 5 opens to $312M globally, Devil Wears Prada 2 crosses $1B, EA builds in-game advertising to replace linear TV budgets, Amazon locks Kevin Durant\'s Boardroom, and People Inc. buys a food festival because AI can\'t replace it.',
        shareText: 'Big3 goes public at $290M, iShowSpeed draws 9.2M viewers for a World Cup game, Toy Story 5 opens to $312M, Pau Gasol bids €55M for Liga F, and EA launches in-game advertising — Week 3 June · Fillip.',
        coreSignal: 'This week\'s stories traced the same pressure point: the distribution intermediary is failing. iShowSpeed drew 9.2 million viewers for a World Cup match — potentially outpacing Fox\'s own broadcast. People Inc. acquired a food festival explicitly because, as their executive said, \'AI can\'t replace that.\' EA built an in-game ad platform to intercept TV budgets migrating from linear. Amazon locked Boardroom to guarantee a direct relationship with sports fans inside its own ecosystem. Formula 1 replaced its ticketing stack with a platform reaching 300 million consumers. When every established middleman is under pressure, capital rushes toward whoever owns the direct connection.',
        ecosystemNews: [
          {
            headline: 'Los Perros del Mal Return to AAA with Five New Members Under WWE Administration',
            body: 'On June 20 at AAA\'s event in Mérida, Yucatán, Los Perros del Mal — one of the most iconic factions in Mexican lucha libre history, originally founded in 2004 by El Hijo del Perro Aguayo — returned with five new members: Ángel Garza, Humberto Carrillo, Daga, NXT\'s Karmen Petrovic, and WWE development athlete Bronco Nima. The faction attacked El Grande Americano to mark their arrival. AAA GM Rey Mysterio is expected to designate a leader soon, with Dominik Mysterio and Damian Priest among the candidates.',
            sourceName: 'Heraldo de México',
            sourceUrl: 'https://heraldodemexico.com.mx/espectaculos/2026/6/21/regresan-los-perros-del-mal-aaa-la-historica-faccion-creada-por-el-hijo-del-perro-aguayo-video-836443.html'
          }
        ],
        stories: [
          {
            order: 1,
            tag: 'Sports Business',
            section: 'sports',
            accentText: '$290M',
            headline: 'Ice Cube\'s Big3 Basketball League Goes Public in $290M Deal',
            emailSummary: '<strong>Ice Cube\'s Big3</strong>, the 3-on-3 professional basketball league co-founded by Ice Cube and Jeff Kwatinetz, agreed to merge with <strong>Graf Global Corp.</strong> — a publicly traded SPAC — in a business combination valued at <strong>$290 million</strong>. The combined entity will be renamed <strong>Big3 Basketball Holdings, Inc.</strong> and is expected to list on NYSE or Nasdaq under ticker symbol <strong>"TONT"</strong> in Q4 2026. <strong>NBA Hall of Famer Clyde Drexler</strong> will serve as commissioner; <strong>Mark King</strong> joins as chairman. The deal makes Big3 the <strong>first publicly traded professional sports league</strong> in U.S. history, allowing retail investors — including fans — to hold equity in a live sports property.',
            whyItMatters: 'Taking a professional sports league public for the first time bypasses traditional franchise ownership structures — allowing retail investors and underrepresented communities to own equity in live sports at a scale that NBA, NFL, and MLB ownership rules have historically blocked.',
            signalText: 'Ice Cube\'s Big3 basketball league agreed to merge with SPAC Graf Global Corp. at a $290 million valuation.',
            sourceName: 'Yahoo Sports',
            sourceUrl: 'https://sports.yahoo.com/articles/ice-cube-big3-basketball-league-140009726.html',
            publishedDate: '2026-06-16'
          },
          {
            order: 2,
            tag: 'Media Rights · NBA',
            section: 'sports',
            accentText: '20.6M viewers',
            headline: '2026 NBA Finals Averaged 20.6 Million Viewers, Doubling 2025',
            emailSummary: 'The 2026 <strong>NBA Finals</strong> — the <strong>New York Knicks</strong> over the <strong>San Antonio Spurs</strong> — averaged <strong>20.6 million viewers</strong> per night across five games on <strong>ABC</strong>, doubling the 2025 series average of <strong>10.2 million</strong>. <strong>Game 5</strong> peaked at <strong>33 million viewers</strong>, the biggest NBA Finals audience since <strong>Michael Jordan\'s final championship in 1998</strong>. Scatter market rates for Game 5 reached <strong>$1.4 million per 30-second unit</strong>; ABC is on pace to surpass the <strong>$288 million in advertising</strong> it captured from the 2025 Finals. The series guarantees three NBA games will appear on 2026\'s list of the <strong>100 most-watched broadcasts</strong> — the first time since 2019.',
            whyItMatters: 'The Knicks\' first title in 53 years transformed the NBA\'s largest media market into its highest-rated Finals since the Jordan era — resetting scatter ad pricing and establishing a new floor for NBA broadcast rights negotiations.',
            signalText: 'The 2026 NBA Finals averaged 20.6 million viewers per night, the highest Finals audience since Michael Jordan\'s last championship in 1998.',
            sourceName: 'Sportico',
            sourceUrl: 'https://www.sportico.com/business/media/2026/nba-finals-knicks-championship-tv-viewers-ratings-abc-1234909990/',
            publishedDate: '2026-06-16'
          },
          {
            order: 3,
            tag: 'Investment · Sports',
            section: 'sports',
            accentText: '€200M+',
            headline: 'L Catterton in Exclusive Talks to Acquire Stake in HYROX from Infront',
            emailSummary: '<strong>L Catterton</strong>, the private equity firm backed by <strong>LVMH\'s Bernard Arnault</strong> family office, entered exclusive talks to acquire a stake in <strong>HYROX</strong> from Swiss media group <strong>Infront Sports & Media</strong>. HYROX is an indoor racing format combining running with functional workout stations; it grew from 650 participants at its <strong>2018 Hamburg debut</strong> to <strong>425,000–550,000 athletes across 80+ events in 30 countries</strong> in the 2024–25 season. The company posted estimated revenue of <strong>€130–140 million</strong> in 2025 with a roughly <strong>20% EBITDA margin</strong>, and projects above <strong>€200 million</strong> in 2026. Specific stake size and transaction value were not disclosed.',
            whyItMatters: 'L Catterton — with prior investments in Peloton and a deep consumer wellness portfolio — acquiring a stake in a mass-participation fitness format at €200M+ projected revenue confirms that PE is treating high-growth fitness events as the same asset class as professional sports.',
            signalText: 'L Catterton entered exclusive talks to acquire a stake in HYROX, which posted estimated 2025 revenue of €130–140 million.',
            sourceName: 'Sporting Goods Intelligence',
            sourceUrl: 'https://www.sgieurope.com/financing/l-catterton-in-exclusive-talks-to-buy-hyrox-stake/121691.article',
            publishedDate: '2026-06-13'
          },
          {
            order: 4,
            tag: 'Investment · Women\'s Sports',
            section: 'sports',
            accentText: '€55M',
            headline: 'Pau Gasol\'s €55M Bid Would Give Him Control of Liga F Commercial Rights',
            emailSummary: '<strong>Pau Gasol</strong>, through his investment vehicle <strong>Gasol16 Ventures</strong>, submitted a <strong>€55 million proposal</strong> to acquire and manage the commercial rights of <strong>Liga F</strong>, Spain\'s top women\'s football division. The proposal goes to a vote at an extraordinary assembly on <strong>June 29</strong>. Gasol — a former NBA star and <strong>IOC Athletes\' Commission member</strong> — has previously invested in <strong>Bay FC</strong> of the NWSL and projects within the WNBA ecosystem. The offer is described as one of the <strong>largest private capital commitments ever made to a women\'s football competition</strong>.',
            whyItMatters: 'A €55M commercial rights bid for a women\'s domestic football league from a credentialed institutional investor signals that women\'s football in Europe is reaching a threshold where capital sees it as a standalone commercial asset — not a development investment.',
            signalText: 'Pau Gasol submitted a €55 million proposal to acquire and manage the commercial rights of Spain\'s Liga F.',
            sourceName: 'iSportConnect',
            sourceUrl: 'https://www.isportconnect.com/pau-gasols-e55-million-liga-f-proposal-signals-a-new-era-for-womens-football/',
            publishedDate: '2026-06-16'
          },
          {
            order: 5,
            tag: 'Media Rights · Streaming',
            section: 'sports',
            accentText: '9.2M viewers',
            headline: 'FIFA and Fox Partner with iShowSpeed to Stream World Cup Live',
            emailSummary: 'Creator <strong>iShowSpeed</strong> (Darren Watkins Jr.) partnered with <strong>FIFA</strong>, <strong>Fox Sports</strong>, and <strong>YouTube</strong> to stream live 2026 World Cup matches from stadiums. U.S. audiences can watch via the <strong>Fox One Prime Channel on YouTube</strong> and the <strong>Fox One streaming service</strong>; international audiences on <strong>iShowSpeed\'s personal YouTube channel</strong>. Speed drew <strong>9.2 million viewers</strong> for Portugal\'s World Cup opener — a figure that may have exceeded Fox\'s own broadcast network audience for the same match. Scheduled upcoming streams include <strong>Argentina vs. Austria</strong> (June 22, Dallas), <strong>Colombia vs. Portugal</strong> (June 27, Miami), and select knockout and semifinal rounds. No financial terms were disclosed.',
            whyItMatters: 'A single creator drawing 9.2 million viewers for a live World Cup match — potentially matching the broadcast network audience — validates the creator-economy as a primary sports distribution channel at the largest global stage in live sports.',
            signalText: 'iShowSpeed drew 9.2 million viewers streaming Portugal\'s World Cup opener via a deal with FIFA and Fox Sports.',
            sourceName: 'Awful Announcing',
            sourceUrl: 'https://awfulannouncing.com/fox/ishowspeed-deal-stream-live-fifa-world-cup-games.html',
            publishedDate: '2026-06-18'
          },
          {
            order: 6,
            tag: 'Sports Business · Ticketing',
            section: 'sports',
            headline: 'Formula 1 Names Fever Official Ticketing Supplier in Five-Year Global Deal',
            emailSummary: '<strong>Formula 1</strong> appointed <strong>Fever</strong> as its <strong>Official Ticketing Supplier</strong> in a five-year global strategic partnership beginning with races in <strong>2027</strong>. Fever will build and operate a new ticketing platform on <strong>F1.com</strong> covering general admission, hospitality packages, and <strong>Paddock Club</strong> tickets. The partnership leverages Fever\'s reach of over <strong>300 million consumers</strong> across <strong>40+ countries</strong>. No financial terms were disclosed.',
            whyItMatters: 'F1 centralizing its global ticketing under a single platform with 300 million consumers converts fan discovery and purchase into a unified data asset — giving the series direct behavioral visibility into fan spending across every race market.',
            signalText: 'Formula 1 appointed Fever as its Official Ticketing Supplier in a five-year global partnership beginning in 2027.',
            sourceName: 'Fever Newsroom',
            sourceUrl: 'https://newsroom.feverup.com/en-US/266843-formula-1-announces-fever-as-new-official-supplier-bringing-new-ticketing-platform-to-fans-around-the-world/',
            publishedDate: '2026-06-16'
          },
          {
            order: 7,
            tag: 'IP · Collectibles',
            section: 'entertainment',
            headline: 'Panini Launches First-Ever U.S. Release of EFL Trading Cards',
            emailSummary: '<strong>Panini America</strong> announced its first-ever U.S. release of <strong>English Football League</strong> trading cards in partnership with the <strong>EFL</strong>. The <strong>Panini Prestige EFL</strong> collection features a <strong>300-card base set</strong> covering all <strong>72 clubs</strong> across the EFL Championship, League One, and League Two for the 2025–26 season. Autographed cards feature EFL stars and legends including <strong>Harry Kane</strong>, <strong>Gareth Bale</strong>, <strong>Gary Lineker</strong>, and <strong>Alan Shearer</strong>. The collection will be available at major U.S. retailers and on Panini\'s website starting next month.',
            whyItMatters: 'The EFL — the world\'s oldest football league, founded 1888 — gaining its first U.S. retail collectibles release reflects the accelerating American appetite for English football beyond the Premier League, opening a commercial channel Panini is monetizing across all 72 lower-division clubs simultaneously.',
            signalText: 'Panini America launched the first-ever U.S. release of English Football League trading cards covering all 72 EFL clubs.',
            sourceName: 'Panini America',
            sourceUrl: 'https://blog.paniniamerica.net/panini-america-announces-the-first-ever-u-s-release-of-english-football-league-trading-cards/',
            publishedDate: '2026-06-16'
          },
          {
            order: 8,
            tag: 'Entertainment · Box Office',
            section: 'entertainment',
            accentText: '$312M',
            headline: 'Toy Story 5 Opens to $312M Globally, Second-Largest Animated Debut Ever',
            emailSummary: '<strong>Toy Story 5</strong> opened to <strong>$160 million</strong> domestically and <strong>$312 million</strong> globally — the largest opening in the franchise\'s history and the <strong>second-largest animated opening weekend of all time</strong>, trailing only Incredibles 2\'s $182.7 million U.S. debut in 2018. The film also claimed the <strong>biggest domestic debut of 2026</strong>, surpassing Universal\'s Super Mario Galaxy Movie ($131.7M). Produced on a <strong>$250 million</strong> budget, the film earned a <strong>94% Rotten Tomatoes score</strong> and an <strong>"A" CinemaScore</strong>. Analysts project it could surpass <strong>Toy Story 4\'s $1.07 billion</strong> global total.',
            whyItMatters: 'Toy Story 5 becoming 2026\'s biggest domestic debut — joining Inside Out 2 and Zootopia 2 both above $1.6B — confirms that Pixar sequels with deep emotional IP remain the most reliable theatrical revenue engine in the studio system.',
            signalText: 'Toy Story 5 opened to $160 million domestically and $312 million globally, the second-largest animated opening weekend in history.',
            sourceName: 'Variety',
            sourceUrl: 'https://variety.com/2026/film/box-office/toy-story-5-box-office-opening-weekend-record-franchise-1236786574/',
            publishedDate: '2026-06-22'
          },
          {
            order: 9,
            tag: 'Entertainment · Box Office',
            section: 'entertainment',
            accentText: '$1B+',
            headline: 'Devil Wears Prada 2 Pushes Two-Film Franchise Past $1 Billion',
            emailSummary: '<strong>The Devil Wears Prada 2</strong>, produced by <strong>Disney</strong> at approximately <strong>$100 million</strong> (plus $80 million in marketing), has grossed <strong>$676 million globally</strong> — pushing the two-film franchise past <strong>$1 billion</strong> in combined earnings. The sequel opened to <strong>$77 million</strong> domestically and <strong>$233 million</strong> globally, nearly triple the original\'s opening weekend. International markets delivered <strong>$458 million</strong> against <strong>$217 million</strong> domestically. The original 2006 film earned <strong>$326 million</strong>. Disney is expected to turn a profitable return despite combined production and marketing costs near <strong>$180 million</strong>.',
            whyItMatters: 'A legacy sequel nearly tripling the original\'s opening and doubling its total gross confirms that established IP with the right cast reassembly can generate blockbuster returns from audiences who weren\'t in the target demographic when the original released.',
            signalText: 'The Devil Wears Prada 2 grossed $676 million globally, pushing the two-film franchise past $1 billion.',
            sourceName: 'Variety',
            sourceUrl: 'https://variety.com/2026/film/box-office/devil-wears-prada-2-franchise-1-billion-box-office-1236781761/',
            publishedDate: '2026-06-18'
          },
          {
            order: 10,
            tag: 'Gaming · Advertising',
            section: 'entertainment',
            headline: 'EA Launches In-Game Advertising Platform Targeting Sports TV Budgets',
            emailSummary: '<strong>Electronic Arts</strong> launched <strong>EA Advertising</strong>, a platform enabling brands to embed customized ads into gameplay through stadium signage and in-game experiences. <strong>Lowe\'s</strong> and <strong>Visa</strong> created in-game experiences inside <strong>EA Sports FC</strong> and <strong>EA Sports College Football</strong>; <strong>PepsiCo\'s Mountain Dew</strong> partnered on <strong>"DEW University,"</strong> a playable team experience in EA Sports College Football 26. EA is pitching gaming inventory to brands as a performance-trackable alternative to declining TV upfront budgets, positioning its sports titles as a direct reach vehicle for highly engaged sports fans.',
            whyItMatters: 'EA monetizing in-game stadium inventory as a replacement for linear TV advertising inserts gaming into the sports media rights conversation — the same fans, the same IP, but a fully interactive and measurable ad environment that broadcast cannot replicate.',
            signalText: 'Electronic Arts launched EA Advertising, an in-game platform letting brands embed ads inside EA Sports titles through stadium signage.',
            sourceName: 'Variety',
            sourceUrl: 'https://variety.com/2026/tv/news/electronic-arts-videogames-sports-advertising-1236781028/',
            publishedDate: '2026-06-17'
          },
          {
            order: 11,
            tag: 'Entertainment · Podcasts',
            section: 'entertainment',
            headline: 'Amazon\'s Wondery Signs Exclusive Distribution Deal With Kevin Durant\'s Boardroom',
            emailSummary: '<strong>Amazon\'s Wondery</strong> signed a wide-ranging agreement with <strong>Boardroom</strong>, the sports and entertainment media company co-founded by <strong>Kevin Durant</strong> and <strong>Rich Kleiman</strong>, covering exclusive distribution and ad-sales rights to Boardroom\'s full podcast slate and digital series. Programming will be distributed across <strong>Prime Video</strong>, <strong>Amazon Music</strong>, and <strong>Fire TV Channels</strong> beginning early 2027, alongside new branded content and live fan engagement opportunities. Boardroom claims a network reaching over <strong>52 million unique monthly visitors</strong>. Annual <strong>Twitch livestreams</strong> featuring Durant are also part of the deal.',
            whyItMatters: 'Amazon acquiring exclusive distribution and ad-sales rights to a 52M-visitor sports media network built around an active NBA superstar converts athlete IP from an endorsement model to full content infrastructure — locking the audience inside Amazon\'s ecosystem rather than licensing it.',
            signalText: 'Amazon\'s Wondery signed exclusive distribution and ad-sales rights to Kevin Durant\'s Boardroom podcast and digital slate.',
            sourceName: 'Variety',
            sourceUrl: 'https://variety.com/2026/digital/news/amazon-wondery-boardroom-kevin-durant-rich-kleiman-podcasts-1236784919/',
            publishedDate: '2026-06-19'
          },
          {
            order: 12,
            tag: 'Entertainment · Live Events',
            section: 'entertainment',
            accentText: '10,000+ attendees',
            headline: 'People Inc. Acquires Austin\'s Hot Luck Festival to Expand Live Events',
            emailSummary: '<strong>People Inc.</strong> — formerly <strong>Dotdash Meredith</strong>, publisher of People, Food & Wine, Travel + Leisure, and 40+ lifestyle brands — acquired <strong>Hot Luck</strong>, an Austin-based food and music festival co-founded by pitmaster <strong>Aaron Franklin</strong>. Hot Luck drew over <strong>10,000 attendees</strong> in 2025, featuring indie music and live-fire cooking. People Inc. acquires the festival brand, guest lists, infrastructure, and all employees, with Franklin and co-founders remaining involved. The company plans to expand the festival into content — video, social, newsletters — and eventually into <strong>new markets</strong>.',
            whyItMatters: 'People Inc. explicitly framing the acquisition as a hedge against AI-driven search traffic declines — "AI can\'t replace that" — confirms that legacy media publishers are treating live experiences as the one distribution channel that resists algorithmic disintermediation.',
            signalText: 'People Inc. acquired Hot Luck, an Austin food and music festival that drew over 10,000 attendees in 2025.',
            sourceName: 'Yahoo Finance',
            sourceUrl: 'https://finance.yahoo.com/small-business/articles/exclusive-people-inc-buys-austin-132406231.html',
            publishedDate: '2026-06-16'
          }
        ]
      },

      // WEEK 2
      {
        slug: 'week-2-june-2026',
        issueNumber: '2',
        weekLabel: 'Week 2',
        dateRange: 'June 8–15, 2026',
        publishedDate: '2026-06-15',
        issueTitle: 'Week 2 — June 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Week two of June: Mahomes becomes the first $500M NFL player, Fox acquires Roku for $25 billion, the Knicks\' first title in 53 years breaks every Fanatics record, UFC holds its first White House event, DAZN and DirecTV sign a five-country World Cup deal, and Mexico anchors three simultaneous capital moves — Liga MX eyeing the stock exchange, Fox locking NFL rights, and Soy Frankelda reaching Netflix as the country\'s first stop-motion film.',
        shareText: 'Mahomes hits $504M, Fox buys Roku for $25B, Knicks break Fanatics records, UFC at the White House, Liga MX eyes the stock exchange — Week 2 June · Fillip.',
        coreSignal: 'Three separate stories this week pointed at the same city. Liga MX announced plans to list on the stock exchange at a $13 billion valuation. Fox locked multi-year NFL broadcast rights into the Mexican market. And Soy Frankelda reached Netflix as the country\'s first stop-motion feature — all in the same week the World Cup began on Mexican soil. Meanwhile in the U.S., the sports economy reset at the top: Mahomes became the first $500M player, Fox paid $25 billion for Roku\'s 100 million streaming households, and the Knicks\' first title since 1973 triggered 8,000 Fanatics orders per minute. Capital knows where the audience is going.',
        latamAngle: 'In a single week, Mexico appeared as the main protagonist in three distinct capital moves. Liga MX Commissioner Mikel Arriola announced plans to pursue a stock exchange listing at a $13 billion valuation — potentially the first for any professional sports league globally — with preliminary offers already received for a 10% stake. Fox locked multi-year NFL broadcast rights into the Mexican market covering the regular season, full postseason, and Super Bowl, ahead of the Azteca international schedule through 2028. And Soy Frankelda — directed by Mexico City brothers Arturo and Roy Ambriz, mentored by Guillermo del Toro — reached Netflix\'s global platform as the country\'s first stop-motion feature. The same week the World Cup began on Mexican soil, the country\'s capital market, broadcast, and IP stories all moved in the same direction.',
        ecosystemNews: [
          {
            headline: 'El Grande Americano Auctions Noche de los Grandes Mask on Fanatics for Charity',
            body: 'The mask worn by El Grande Americano during his mask-versus-mask victory at AAA\'s Noche de los Grandes on May 30 — in which Chad Gable was unmasked as the Original Grande Americano at Arena Monterrey — went up for auction on Fanatics on June 12. The listing reached $6,000 within hours of going live. Bidding closes June 25, with 100% of proceeds benefiting Dr. Sonrisas, a Mexican children\'s cancer charity.',
            sourceName: 'Crónica MX',
            sourceUrl: 'https://www.cronica.com.mx/deportes/2026/06/12/el-grande-americano-subasta-su-mascara-de-la-noche-de-los-grandes-en-cuanto-va-la-puja/'
          }
        ],
        stories: [
          {
            order: 1,
            tag: 'Sports Business · NFL',
            section: 'sports',
            accentText: '$504.75M',
            headline: 'Mahomes Signs Reworked Deal Making Him First $500M NFL Player',
            emailSummary: 'The <strong>Kansas City Chiefs</strong> and quarterback <strong>Patrick Mahomes</strong> agreed to a reworked contract extension adding two years to his existing deal, pushing the total value to <strong>$504.75 million</strong> — the first NFL contract to exceed $500 million. The deal extends through the <strong>2033 season</strong> at an average annual value of <strong>$64 million</strong>, an NFL record. Through incentives and escalators, Mahomes can earn up to <strong>$522.25 million</strong>. The agreement was finalized while Mahomes remains in recovery from a <strong>torn ACL and LCL</strong> suffered in December, with the QB participating only in limited 7-on-7 drills at minicamp.',
            whyItMatters: 'The first $500M NFL player was signed mid-injury recovery — confirming that franchise-quarterback certainty commands a premium regardless of health status, and setting a new floor for elite QB valuations across the entire league.',
            signalText: 'The Kansas City Chiefs extended Patrick Mahomes\'s contract to $504.75 million through 2033, the first NFL deal over $500 million.',
            sourceName: 'ESPN',
            sourceUrl: 'https://www.espn.com/nfl/story/_/id/49021927/sources-chiefs-patrick-mahomes-make-500m-reworked-deal',
            publishedDate: '2026-06-10'
          },
          {
            order: 2,
            tag: 'Media Rights · Mexico',
            section: 'sports',
            headline: 'Fox Secures Multi-Year NFL Broadcasting Rights for the Mexican Market',
            emailSummary: '<strong>Fox Sports</strong> secured expanded multi-year NFL broadcasting rights for <strong>Mexico</strong> beginning with the 2026 season, covering weekly Sunday and Thursday night games, Thanksgiving Day programming, all six <strong>NFC Conference playoff games</strong>, the Pro Bowl, and the <strong>Super Bowl</strong>. Distribution spans <strong>Fox</strong> and <strong>Fox+</strong> linear channels, the <strong>Fox One</strong> OTT streaming service, and select programming on the free <strong>Tubi</strong> platform. <strong>TelevisaUnivision</strong> continues concurrent coverage under a separate renewal. Ten NFL teams hold marketing rights in Mexico, and the league is committed to international games at <strong>Estadio Azteca</strong> through 2028.',
            whyItMatters: 'Fox is building a full-stack NFL broadcast presence in Mexico — linear, streaming, and free — locking the Super Bowl and postseason into the market ahead of the 2026 World Cup year and the growing NFL fan base across Latin America.',
            signalText: 'Fox extended multi-year NFL broadcasting rights in Mexico covering the regular season, full postseason, and Super Bowl.',
            sourceName: 'Sportcal',
            sourceUrl: 'https://www.sportcal.com/media/fox-expands-nfl-rights-to-mexico-with-expansive-multi-year-slate/',
            publishedDate: '2026-06-10'
          },
          {
            order: 3,
            tag: 'Valuation · Liga MX',
            section: 'sports',
            accentText: '$13B',
            headline: 'Liga MX Explores Stock Exchange Listing at a $13 Billion Valuation',
            emailSummary: '<strong>Liga MX Commissioner Mikel Arriola</strong> announced plans to pursue a <strong>stock exchange listing</strong> and open the league to private institutional investment, speaking at a conference on the World Cup\'s economic impact organized by Mexico\'s <strong>BIVA</strong> exchange. The league has been valued at <strong>$13 billion</strong> and has already received preliminary offers for a <strong>10% ownership stake</strong>. Arriola stated that external investor resources will be required to complete the consolidation of broadcasting rights — one of the league\'s core strategic goals since its April governance split from the FMF. If completed, <strong>Liga MX would be the first professional sports league in the world to trade directly on a public exchange</strong>.',
            whyItMatters: 'A $13B Liga MX on a public exchange would be a structural first for global professional sport — and the step before it, centralizing broadcasting rights through institutional capital, is the direct commercial payoff of the governance reform the league voted through in April.',
            signalText: 'Liga MX Commissioner Arriola announced plans to list the league on the stock exchange at a $13 billion valuation.',
            sourceName: 'ESPN MX',
            sourceUrl: 'https://www.espn.com.mx/futbol/mexico/nota/_/id/16801519/liga-mx-buscara-incursion-bolsa-e-inversion-privada',
            publishedDate: '2026-06-10'
          },
          {
            order: 4,
            tag: 'Sports Business · Merchandise',
            section: 'sports',
            accentText: '8,000/min',
            headline: 'Knicks\' First Title in 53 Years Sets All-Sports Fanatics Sales Record',
            emailSummary: 'The <strong>New York Knicks</strong> won their first NBA championship since 1973, defeating the <strong>San Antonio Spurs 94–90</strong> in Game 5 to take the Finals series <strong>4–1</strong>. In the 24 hours following the win, Knicks championship merchandise became the top seller across all sports in <strong>Fanatics history</strong> — surpassing the record set by the 2025 <strong>Philadelphia Eagles</strong> after Super Bowl LIX. Fanatics took in more than <strong>8,000 orders per minute</strong> immediately after the final whistle and released over <strong>300 championship products</strong>. The team is on pace to surpass the <strong>2016 Chicago Cubs</strong> as the all-time top championship seller in Fanatics history. Unique items include a <strong>$10,000 Swarovski crystal leather jacket</strong> and a Seinfeld-inspired <strong>"Summer of the Knicks"</strong> tee.',
            whyItMatters: 'A 53-year title drought in the largest U.S. media market produces the highest-velocity merchandise moment in Fanatics history — confirming that suppressed fan bases with deep identity ties generate disproportionate commercial release events when they finally win.',
            signalText: 'Knicks championship gear set the all-sports 24-hour Fanatics sales record, generating over 8,000 orders per minute after their NBA title win.',
            sourceName: 'The Athletic',
            sourceUrl: 'https://www.nytimes.com/athletic/7361292/2026/06/15/new-york-knicks-nba-championship-gear-fanatics/',
            publishedDate: '2026-06-15'
          },
          {
            order: 5,
            tag: 'Live Events · UFC',
            section: 'sports',
            accentText: '$60M+',
            headline: 'UFC Freedom 250 at the White House Delivers Record Paramount+ Numbers',
            emailSummary: '<strong>UFC</strong> held <strong>Freedom 250</strong> on the White House South Lawn on <strong>June 14, 2026</strong> — the first-ever UFC event at the complex — to mark America\'s 250th anniversary. <strong>President Trump</strong> watched cage-side alongside <strong>Dana White</strong>, with event production costs exceeding <strong>$60 million</strong>. The card aired on <strong>Paramount+</strong>, delivering what Dana White described as "monstrous" viewership numbers. Over <strong>4,000 guests</strong> attended on the South Lawn by invitation; security involved <strong>seven federal agencies</strong> across <strong>11 months of planning</strong>. Corporate sponsors included <strong>Bud Light</strong>, <strong>Dodge Ram</strong>, <strong>Corona Extra</strong>, and <strong>Polymarket</strong>. The main card featured <strong>Ilia Topuria vs. Justin Gaethje</strong> for the Lightweight title and <strong>Alex Pereira vs. Ciryl Gane</strong> for the Interim Heavyweight belt.',
            whyItMatters: 'A UFC event that costs $60M+ to produce, requires seven federal agencies, and delivers record Paramount+ viewership in a single night confirms that UFC\'s political access is now a measurable commercial asset — and a live events benchmark for institutional-scale sponsorship.',
            signalText: 'UFC held its first-ever White House event on June 14, 2026, with production costs exceeding $60 million and record Paramount+ viewership.',
            sourceName: 'ABC News',
            sourceUrl: 'https://abcnews.com/Politics/inside-trumps-ufc-fight-white-house-south-lawn/story?id=133819655',
            publishedDate: '2026-06-14'
          },
          {
            order: 6,
            tag: 'Media Rights · Latin America',
            section: 'sports',
            accentText: '104 matches',
            headline: 'DAZN and DirecTV Latin America Sign Five-Country World Cup Deal',
            emailSummary: '<strong>DAZN</strong> struck a multi-year agreement with <strong>DirecTV Latin America</strong> to carry its <strong>DSPORTS</strong>, <strong>DSPORTS2</strong>, and <strong>DSPORTS+</strong> channels on DAZN\'s platform across five countries: <strong>Chile</strong>, <strong>Colombia</strong>, <strong>Ecuador</strong>, <strong>Peru</strong>, and <strong>Uruguay</strong>. The deal delivers all <strong>104 FIFA World Cup 2026 matches</strong> live to DAZN subscribers in those markets. The package also includes <strong>Copa América</strong>, <strong>CONMEBOL Sudamericana</strong>, FIBA competitions, tennis, and MMA. DSPORTS is owned by <strong>Grupo Werthein</strong>, which acquired DirecTV Latin America from AT&T in 2021. The deal was announced <strong>June 11</strong>, days before World Cup kickoff.',
            whyItMatters: 'DAZN now holds a direct distribution path for all 104 World Cup matches across five key South American markets — building the subscriber base it needs to compete for the next LatAm rights cycle, regardless of the outcome of its broader DirecTV acquisition ambitions.',
            signalText: 'DAZN and DirecTV Latin America signed a multi-year deal giving DAZN subscribers in five countries access to all 104 World Cup matches live.',
            sourceName: 'Reuters',
            sourceUrl: 'https://www.reuters.com/sports/soccer/dazn-directv-latin-america-strike-sports-channel-deal-ahead-world-cup-2026-06-11/',
            publishedDate: '2026-06-11'
          },
          {
            order: 7,
            tag: 'Entertainment · M&A',
            section: 'entertainment',
            accentText: '$25B',
            headline: 'Fox Acquires Roku for $25 Billion, Adding 100 Million Streaming Households',
            emailSummary: '<strong>Fox Corporation</strong> announced an agreement to acquire <strong>Roku</strong> for <strong>$25 billion</strong> total, paying <strong>$160 per share</strong> in a cash-and-stock transaction. Roku reaches more than <strong>100 million global streaming households</strong>, making it the most widely deployed connected TV platform in the U.S. The combined company will rank as the <strong>third-largest U.S. TV player</strong> by share of viewing, behind YouTube and Netflix. Fox expects <strong>$400 million in annual cost synergies</strong> and for the deal to be accretive to free cash flow by 2029. The transaction is expected to close in <strong>H1 2027</strong>. <strong>Fox shares fell 18%</strong> on announcement day. <strong>Roku founder Anthony Wood</strong> will join Fox\'s board.',
            whyItMatters: 'Fox is not just buying a platform — it is acquiring direct relationships with 100 million streaming households and the advertising infrastructure that sits in front of them. Combining live sports and news rights with Roku\'s connected TV reach creates a distribution advantage that pure content players cannot replicate.',
            signalText: 'Fox Corporation agreed to acquire Roku for $25 billion, adding over 100 million global streaming households to its portfolio.',
            sourceName: 'NBC News',
            sourceUrl: 'https://www.nbcnews.com/business/media/fox-buys-roku-22-billion-rcna350097',
            publishedDate: '2026-06-15'
          },
          {
            order: 8,
            tag: 'Entertainment · Labor',
            section: 'entertainment',
            headline: 'DGA Reaches Tentative Four-Year Deal With Studios and Streamers',
            emailSummary: 'The <strong>Directors Guild of America</strong> reached a tentative four-year collective bargaining agreement with the <strong>Alliance of Motion Picture and Television Producers</strong> on June 9, 2026 — roughly three weeks before the previous contract\'s June 30 expiration. The deal was negotiated under new DGA President <strong>Christopher Nolan</strong> and aligns with the four-year terms secured earlier in 2026 by both the <strong>Writers Guild of America</strong> and <strong>SAG-AFTRA</strong>. Top priorities included employment protections, health plan sustainability, and AI guardrails. Full financial terms will not be released until the <strong>DGA National Board</strong> completes its review; approximately <strong>20,000 members</strong> will then vote on ratification.',
            whyItMatters: 'Three major Hollywood guilds — WGA, SAG-AFTRA, and now DGA — have all secured four-year terms in 2026. Aligned expiration dates give studios and streamers multi-year labor peace, removing a major production disruption risk at the moment the industry rebuilds post-strike output capacity.',
            signalText: 'The DGA reached a tentative four-year collective bargaining agreement with studios and streamers, matching WGA and SAG-AFTRA terms.',
            sourceName: 'Deadline',
            sourceUrl: 'https://deadline.com/2026/06/dga-deal-christopher-nolan-lstudios-1236952188/',
            publishedDate: '2026-06-09'
          },
          {
            order: 9,
            tag: 'IP · Tennis · Digital',
            section: 'sports',
            headline: 'ATP Expands TikTok Partnership to Cover All Nine Masters 1000 Events',
            emailSummary: 'The <strong>ATP Tour</strong> and <strong>TikTok</strong> expanded their global content partnership to cover all <strong>nine ATP Masters 1000 events</strong> and the <strong>Nitto ATP Finals</strong>, establishing a year-round platform presence. The <strong>"On Tour With" creator program</strong> — launched at the 2025 ATP Finals — extends to all Masters 1000 and select <strong>ATP 500</strong> events, granting behind-the-scenes access including media days and practice sessions. Since the partnership began, top-100 ATP players on TikTok have <strong>nearly doubled</strong> and posts tagged <strong>#tennis grew over 25%</strong> during 2025. Players including <strong>Carlos Alcaraz</strong>, <strong>Ethan Quinn</strong>, and <strong>Zizou Bergs</strong> received platform education through the program.',
            whyItMatters: 'Expanding to all nine Masters 1000 events converts a one-off content experiment into a systematic year-round distribution strategy — positioning TikTok as the primary discovery channel for tennis\'s next generation of fans at the sport\'s highest commercial tier.',
            signalText: 'ATP expanded its TikTok content partnership to all nine Masters 1000 tournaments and the ATP Finals for the 2026 season.',
            sourceName: 'TikTok Newsroom',
            sourceUrl: 'https://newsroom.tiktok.com/tiktok-atp-expand-partnership-to-attract-the-next-generation-of-global-tennis-fans',
            publishedDate: '2026-06-09'
          },
          {
            order: 10,
            tag: 'Entertainment · IP · Mexico',
            section: 'entertainment',
            headline: 'Soy Frankelda Reaches Netflix as Mexico\'s First Stop-Motion Feature',
            emailSummary: '<strong>Soy Frankelda</strong> (I Am Frankelda), <strong>Mexico\'s first stop-motion feature film</strong>, launched globally on <strong>Netflix</strong> on <strong>June 12, 2026</strong>. Directed by brothers <strong>Arturo</strong> and <strong>Roy Ambriz</strong> at their <strong>Cinema Fantasma</strong> studio in Mexico City, the film follows a 19th-century writer who confronts the fictional monsters she created. Filmmaker <strong>Guillermo del Toro</strong> mentored the Ambriz brothers and connected them directly to Netflix. Originally developed as a 30-minute Warner special, the project expanded into a feature independently co-financed — including a mortgage on the family home. Before its Netflix launch, it was <strong>Mexico\'s third-highest-grossing film of 2025</strong> and earned a nomination for <strong>Best Independent Feature at the Annie Awards</strong>.',
            whyItMatters: 'A Mexican stop-motion film that self-financed through a family mortgage, earned $50M+ pesos in theaters, and reached Netflix via Guillermo del Toro\'s direct introduction is a complete IP origin story — from regional cultural product to global streaming through a single relationship unlock.',
            signalText: 'Mexico\'s first stop-motion feature film, Soy Frankelda, launched globally on Netflix on June 12, 2026.',
            sourceName: 'LA Times ES',
            sourceUrl: 'https://www.latimes.com/espanol/entretenimiento/articulo/2026-06-13/yo-soy-frankelda-el-hito-de-la-animacion-mexicana-nos-lleva-un-mundo-magico-y-escalofriante',
            publishedDate: '2026-06-13'
          }
        ]
      },

      // WEEK 1
      {
        slug: 'week-1-june-2026',
        issueNumber: '1',
        weekLabel: 'Week 1',
        dateRange: 'May 30 – June 8, 2026',
        publishedDate: '2026-06-08',
        issueTitle: 'Week 1 — June 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Week one of June: Napoli rejects a €2B American bid, Ramos\'s €444M Sevilla deal collapses, Dončić invests in a Rome-bound Italian club eyeing NBA Europe, Curry signs a 10-year $400M deal with Li-Ning, Airbnb partners with the WSL with a £1M player fund, FIFA and Netflix launch a World Cup game on June 11, UMG rejects Ackman\'s $64B takeover and buys back €250M of his stake, Michael crosses $854M to become Lionsgate\'s highest-grossing film, and Backrooms crosses $212M in 10 days to become A24\'s all-time highest-grossing film.',
        shareText: 'Napoli rejects €2B, Ramos\'s Sevilla deal collapses, Dončić buys a Rome club, Curry signs $400M with Li-Ning, FIFA × Netflix launch a World Cup game, UMG rejects $64B, Backrooms hits $212M — Week 1 of Fillip.',
        coreSignal: 'Three controlling parties rejected combined offers exceeding €65 billion this week: Napoli at €2B, Sevilla\'s shareholders at €444M, UMG\'s board at $64.4B. In each case, the incumbent believed the offer undervalued their asset. The deals that closed moved in the opposite direction — Curry\'s $400M Li-Ning pact, FIFA\'s Netflix game, Dončić\'s NBA Europe franchise — built on new geographies and distributors outside the traditional Western ownership playbook. The most valuable assets in sports and entertainment are being priced by the people who hold them, not by those trying to buy them.',
        ecosystemNews: [
          {
            headline: 'WWE Broadcasts AAA\'s Grande Americano Mask Match on Netflix After Raw',
            body: 'On June 1, 2026, WWE gave the AAA Noche de los Grandes mask match — in which Chad Gable was unmasked as the Original Grande Americano — an encore broadcast on Netflix immediately following Monday Night Raw. The replay extended the cross-promotional AAA × WWE storyline to Netflix\'s global subscriber base, becoming one of the most shared lucha libre moments in recent memory.',
            sourceName: 'Record MX',
            sourceUrl: 'https://www.record.com.mx/historia/wwe-sorprende-en-netflix-con-la-repeticion-de-la-lucha-de-mascara-contra-mascara-del-grande-americano-2026060121014813548'
          },
          {
            headline: 'TripleManía 34 Goes Two Nights: Las Vegas on September 11, Arena CDMX on September 13',
            body: 'AAA confirmed TripleManía 34 in a two-night format for the first time in the event\'s history. Night 1 takes place September 11 at the Luxor Hotel & Casino in Las Vegas — AAA\'s formal entry into the U.S. live events market — with Night 2 on September 13 at Arena CDMX. The official card has not been announced.',
            sourceName: 'Vanguardia',
            sourceUrl: 'https://vanguardia.com.mx/deportes/triplemania-34-lucha-libre-aaa-llegara-a-las-vegas-y-tendra-gran-cierre-en-la-arena-cdmx-FF21066535'
          }
        ],
        stories: [
          {
            order: 1,
            tag: 'Ownership · Football',
            section: 'sports',
            accentText: '€2B',
            headline: 'Napoli Owner Rejects €2 Billion American Consortium Bid',
            emailSummary: '<strong>Matt Rizzetta</strong> of <strong>Underdog Global Partners</strong> led a consortium offering <strong>€2 billion</strong> for <strong>Napoli</strong> — a significant premium above the club\'s <strong>€1.1 billion</strong> May 2025 valuation. Owner <strong>Aurelio De Laurentiis</strong> (77), who rescued the club from bankruptcy in 2004, rejected the bid outright. No formal due diligence was reached. The proposed project aimed to create a multi-sport hub integrating football and basketball infrastructure.',
            whyItMatters: 'A €2B rejection at a significant premium sets a public price floor for one of Serie A\'s top franchises — and confirms that Italian football\'s most valuable clubs remain in the hands of owner-operators unwilling to monetize even at a material premium.',
            signalText: 'Aurelio De Laurentiis rejected a €2 billion takeover bid for Napoli, declining to enter formal due diligence.',
            sourceName: 'Goal',
            sourceUrl: 'https://www.goal.com/en/lists/napoli-owner-rejects-2bn-takeover-bid-american-group-not-for-sale/blt8e76389fff9db06f',
            publishedDate: '2026-06-01'
          },
          {
            order: 2,
            tag: 'Ownership · M&A',
            section: 'sports',
            accentText: '€444M',
            headline: 'Sergio Ramos\'s €444M Sevilla Takeover Collapses Before Deadline',
            emailSummary: '<strong>Sergio Ramos</strong> led a consortium — including Mexican investors and financing from <strong>Banco Santander</strong> — to acquire <strong>85% of Sevilla</strong> for <strong>€444 million</strong>. In late-stage negotiations, the group restructured its offer by splitting the capital increase into two installments. <strong>Sevilla\'s shareholders terminated talks</strong>. <strong>La Liga</strong>\'s regulatory intervention contributed to the collapse. The club faces a <strong>June 30 deadline</strong> to complete a €120M capital increase or face acute financial distress.',
            whyItMatters: 'The collapse leaves Sevilla without critical capital days before a hard regulatory deadline, placing one of Spain\'s most storied clubs in financial distress with limited time to secure an alternative investor.',
            signalText: 'Sergio Ramos\'s consortium walked away from a €444 million agreement to acquire 85% of Sevilla.',
            sourceName: 'Goal',
            sourceUrl: 'https://www.goal.com/en/lists/sergio-ramos-sevilla-takeover-collapse-la-liga-investment-news/blt0608ab9cd499a19a',
            publishedDate: '2026-05-28'
          },
          {
            order: 3,
            tag: 'Investment · Basketball',
            section: 'sports',
            headline: 'Luka Dončić Invests in Italian Club Relocating to Rome for NBA Europe',
            emailSummary: '<strong>Luka Dončić</strong> joined an investor group led by former <strong>Dallas Mavericks</strong> president <strong>Donnie Nelson</strong> to acquire <strong>Vanoli Cremona</strong>, relocating to <strong>Rome</strong> for the 2026–27 season. The team will position itself for a spot in <strong>NBA Europe</strong>, a 16-team league under development with FIBA that could debut as early as fall 2027. Stake size was not disclosed. Dončić: "I have dreamed about owning a team in Europe for a long time."',
            whyItMatters: 'NBA Europe is the most significant structural expansion in professional basketball in decades. Dončić is simultaneously a player and franchise owner positioning for inclusion in a league targeting Rome, Milan, London, Paris, and other major European markets.',
            signalText: 'Luka Dončić joined an investment group acquiring an Italian club relocating to Rome to compete for a spot in NBA Europe.',
            sourceName: 'Yahoo Sports',
            sourceUrl: 'https://sports.yahoo.com/nba/article/luka-doncic-invests-in-italian-team-thats-relocating-to-rome-could-represent-city-in-nba-europe-202324873.html',
            publishedDate: '2026-05-29'
          },
          {
            order: 4,
            tag: 'Sponsorship · Brand',
            section: 'sports',
            accentText: '$400M',
            headline: 'Stephen Curry Signs 10-Year, $400M Endorsement Deal with Li-Ning',
            emailSummary: '<strong>Stephen Curry</strong> signed a <strong>10-year, $400 million</strong> endorsement deal with Chinese sportswear brand <strong>Li-Ning</strong>, ending his sneaker free agency after splitting from <strong>Under Armour</strong> in November 2025. The agreement covers basketball, athleisure, a golf line, and gives Curry the right to sign athletes under <strong>Curry Brand</strong>. <strong>Li-Ning</strong> plans Curry Brand retail stores in the US and China. Curry chose Li-Ning over at least one competitor that offered higher financial terms.',
            whyItMatters: 'A $400M shoe deal with a Chinese brand — in the current trade environment — signals that global athlete IP operates on its own commercial logic. Curry Brand\'s entry into China with Li-Ning\'s retail infrastructure is the most significant expansion of an NBA player brand into Asia in years.',
            signalText: 'Stephen Curry signed a 10-year, $400 million endorsement deal with Chinese sportswear brand Li-Ning.',
            sourceName: 'ESPN',
            sourceUrl: 'https://www.espn.com/nba/story/_/id/48940127/stephen-curry-signs-chinese-sportswear-company-li-ning',
            publishedDate: '2026-06-02'
          },
          {
            order: 5,
            tag: 'Sponsorship · Women\'s Sports',
            section: 'sports',
            accentText: '£1M',
            headline: 'Airbnb Signs Multi-Year WSL Partnership with £1M Player Fund',
            emailSummary: '<strong>Airbnb</strong> became the official accommodation and experiences partner of England\'s <strong>Women\'s Super League</strong> in a multi-year deal. The partnership includes a three-year <strong>£1 million Player Accommodation Fund</strong>, providing <strong>$2,000 in Airbnb credit</strong> per eligible player during every WSL and WSL2 transfer window. Airbnb cited a 15% year-on-year increase in bookings around WSL fixtures. <strong>WSL attendance has risen 31%</strong> since the 2022–23 season.',
            whyItMatters: 'Consumer brands structuring deals around athlete welfare — not just logo placement — is a new sponsorship model emerging in women\'s sports. The player accommodation fund addresses a known barrier to recruitment, giving Airbnb direct utility inside the league\'s operations.',
            signalText: 'Airbnb signed a multi-year partnership with the Women\'s Super League including a £1 million three-year player accommodation fund.',
            sourceName: 'Sportcal',
            sourceUrl: 'https://www.sportcal.com/sponsorship/airbnb-continues-sports-strategy-with-wsl-partnership/',
            publishedDate: '2026-06-02'
          },
          {
            order: 6,
            tag: 'Gaming · Streaming',
            section: 'entertainment',
            headline: 'FIFA and Netflix Launch Free World Cup Game on June 11',
            emailSummary: '<strong>FIFA</strong> and <strong>Netflix Games</strong> announced <strong>FIFA World Cup: Launch Edition</strong>, developed by <strong>Delphi Interactive</strong>, launching <strong>June 11</strong> — the day the 2026 World Cup begins — across 19 markets including the US, UK, Germany, France, and Mexico. The game is free with a Netflix subscription. Players use a phone as controller and TV as screen, with all <strong>48 teams</strong>, <strong>16 real stadiums</strong>, and <strong>1,248 players</strong>. The game updates daily throughout the tournament based on real results.',
            whyItMatters: 'FIFA is building a direct gaming relationship with Netflix\'s subscriber base at peak global attention — entirely outside EA\'s ecosystem. Netflix describes this as its biggest gaming push to date, using the World Cup to move gaming from an optional feature to a front-page product.',
            signalText: 'FIFA and Netflix Games launched a free World Cup video game available to all Netflix subscribers from June 11, 2026.',
            sourceName: 'Variety',
            sourceUrl: 'https://variety.com/2026/gaming/news/fifa-video-game-netflix-world-cup-1236766390/',
            publishedDate: '2026-06-04'
          },
          {
            order: 7,
            tag: 'IP · Capital Markets',
            section: 'entertainment',
            accentText: '$64B',
            headline: 'UMG Rejects Ackman\'s $64B Takeover Bid and Buys Back €250M',
            emailSummary: '<strong>Universal Music Group\'s</strong> board unanimously rejected a <strong>$64.4 billion</strong> cash-and-stock takeover bid from <strong>Bill Ackman\'s Pershing Square</strong> as "fundamentally and materially undervaluing" the company. Ackman subsequently exited his <strong>4.7% stake</strong> (~80.6 million shares). UMG repurchased <strong>€250 million ($290.8M)</strong> of those shares at <strong>€17.66 per share</strong> — outside its existing buyback program. UMG\'s stock was down <strong>14% over six months</strong> and 33% over 12 months at the time of the announcement.',
            whyItMatters: 'UMG rejecting the largest publicly offered music rights acquisition and immediately buying back the departing stake signals the board believes its catalogue is worth materially more than both the bid and current market pricing. The failed offer sets a public $64B floor on how management values UMG\'s IP.',
            signalText: 'UMG\'s board rejected Bill Ackman\'s $64.4 billion takeover bid and repurchased €250 million of Pershing Square\'s exiting stake.',
            sourceName: 'The Wrap',
            sourceUrl: 'https://www.thewrap.com/industry-news/business/universal-music-group-bill-ackman-pershing-square-stock-buyback/',
            publishedDate: '2026-06-04'
          },
          {
            order: 8,
            tag: 'Entertainment · Box Office',
            section: 'entertainment',
            accentText: '$854M',
            headline: 'Michael Biopic Becomes Lionsgate\'s All-Time Highest-Grossing Film',
            emailSummary: 'The <strong>Michael Jackson biopic</strong> <strong>Michael</strong>, directed by <strong>Antoine Fuqua</strong> and starring <strong>Jaafar Jackson</strong>, opened to <strong>$97.2 million</strong> domestically and <strong>$217.4 million</strong> worldwide — Lionsgate\'s biggest opening ever. Now in its seventh weekend, the film has crossed <strong>$854.6 million globally</strong>. It surpassed <strong>Bohemian Rhapsody</strong> as the highest-grossing musical biopic in US history on its 16th release day. A Japan opening on June 12 is expected to push it past <strong>$900 million</strong> worldwide.',
            whyItMatters: 'A contested biopic delivering $854M+ globally confirms that estate-approved IP with a built-in fan base can generate blockbuster returns regardless of subject controversy — resetting the valuation framework for life-rights acquisitions and music catalogue film deals.',
            signalText: 'Michael crossed $854 million globally in its seventh weekend, becoming Lionsgate\'s highest-grossing film of all time.',
            sourceName: 'Deadline',
            sourceUrl: 'https://deadline.com/2026/06/box-office-michael-lionsgate-record-1236942231/',
            publishedDate: '2026-06-02'
          },
          {
            order: 9,
            tag: 'Entertainment · Box Office',
            section: 'entertainment',
            accentText: '$212M',
            headline: 'Backrooms Becomes A24\'s First Film to Cross $200 Million',
            emailSummary: '<strong>Backrooms</strong> crossed <strong>$212 million globally</strong> in just <strong>10 days</strong> of release — overtaking <strong>Marty Supreme</strong> ($191M) to become <strong>A24\'s all-time highest-grossing film</strong>. Domestic total stands at <strong>$135 million</strong>; international at <strong>$77 million</strong> across 57 territories. <strong>Latin America</strong> led international performance with <strong>$24.2 million</strong> — A24\'s strongest regional total ever. Production budget: ~<strong>$10 million</strong>, co-financed by A24 and Chernin Entertainment.',
            whyItMatters: 'A $10M film crossing $200M globally in 10 days and becoming A24\'s all-time leader confirms that creator-economy directors with built-in digital audiences can outperform the studio system\'s cost model at scale. Latin America driving international performance is the most significant regional signal in A24\'s distribution history.',
            signalText: 'Backrooms crossed $212 million globally in 10 days, becoming A24\'s highest-grossing film ever on a $10 million budget.',
            sourceName: 'Variety',
            sourceUrl: 'https://variety.com/2026/film/box-office/backrooms-a24-highest-grossing-movie-overtaking-marty-supreme-1236768950/',
            publishedDate: '2026-06-07'
          }
        ]
      }

    ]
  },

  // MAY 2026
  {
    slug: 'may-2026',
    isCurrent: false,
    monthLabel: 'May 2026',
    editionTag: 'Sports · Entertainment · IP · Capital',
    publishedDate: '2026-06-01',
    dateRange: 'May 23 – June 1, 2026',
    introLine: 'Nine signals from Week 4: MSG files to split the Knicks and Rangers, Caesars sells for $17.6B, the CFL signs a $500M broadcast landmark, CBS locks Women\'s Super League rights through 2029, Apple broadcasts MLS with 15 iPhones, SailGP signs Rome, Backrooms sets A24\'s opening record on a $10M budget, CNN sues Perplexity, and Bad Bunny launches 150 pieces with Zara.',
    issues: [

      // WEEK 4
      {
        slug: 'week-4-may-2026',
        issueNumber: '4',
        weekLabel: 'Week 4',
        dateRange: 'May 23 – June 1, 2026',
        publishedDate: '2026-06-01',
        issueTitle: 'Week 4 — May 2026',
        editionTag: 'Sports · Entertainment · IP · Capital',
        introLine: 'Week four of May: MSG Sports files to split the Knicks and Rangers into two public companies, Caesars goes to Fertitta for $17.6B, the CFL signs its largest broadcast deal ever at $500M, CBS locks Women\'s Super League rights through 2029, Apple broadcasts MLS with 15 iPhones, SailGP signs Rome to a three-year deal, Backrooms sets A24\'s opening record on a $10M budget, CNN sues Perplexity, and Bad Bunny launches 150 pieces with Zara.',
        shareText: 'MSG splits the Knicks and Rangers, Caesars sold for $17.6B, CFL\'s $500M broadcast deal, A24\'s opening record, CNN vs. Perplexity, and Bad Bunny x Zara — Week 4 of Fillip.',
        coreSignal: 'The throughline this week is capital repricing the creator layer. The CFL\'s $500M deal adds YouTube as a distribution partner. Apple uses iPhones to broadcast professional sports. Backrooms earns $81M for A24 on a $10M budget directed by a 20-year-old YouTuber. CNN sues Perplexity for distributing journalism that took real resources to produce. Across sports, film, and media, the economic advantage is shifting to whoever controls the direct audience relationship — and every incumbent structure is either adapting or being disrupted.',
        latamAngle: 'Bad Bunny — Benito Antonio Martínez Ocasio from Vega Alta, Puerto Rico — is launching a 150-piece global fashion collection with Zara bearing his given name. As the most-streamed artist in the world for multiple consecutive years, his crossover from music into durable consumer goods at Zara\'s scale — 5,800+ stores across 93 markets — is the most commercially significant product launch by a Latin American artist in 2026. The Benito Antonio name signals intent: this is not a celebrity licensing deal, it is an artist asserting his creative identity as a standalone commercial IP.',
        ecosystemNews: [
          {
            headline: 'El Grande Americano Wins Mask Match at Noche de los Grandes — Chad Gable Unmasked',
            body: 'At AAA\'s Noche de los Grandes on May 30 at Arena Monterrey, El Grande Americano defeated Original Grande Americano in the main mask match. Pimpinela Escarlata intervened with a guitar shot that shifted momentum; both competitors were busted open. Upon losing, Original Grande Americano was unmasked and revealed to be WWE\'s Chad Gable — deepening the cross-promotional storyline between AAA and WWE.',
            sourceName: 'Medio Tiempo',
            sourceUrl: 'https://www.mediotiempo.com/lucha-libre/resultado-el-grande-americano-vs-original-grande-americano-quien-gano-la-noche-de-los-grandes'
          }
        ],
        stories: [
          {
            order: 1,
            tag: 'Ownership · Corporate',
            section: 'sports',
            headline: 'MSG Sports Files with SEC to Split the Knicks and Rangers into Separate Companies',
            emailSummary: '<strong>Madison Square Garden Sports Corp.</strong> filed a confidential initial <strong>Form 10</strong> registration statement with the <strong>SEC</strong> to split the <strong>New York Knicks</strong> and <strong>New York Rangers</strong> into two separate publicly traded companies. The MSG Sports board approved the plan in February. The Knicks company would include the Knicks and their G League affiliate; the Rangers company would include the Rangers and the Hartford Wolf Pack. <strong>Silver Lake</strong> holds a <strong>10% stake</strong> in MSG Sports. CEO <strong>James Dolan</strong> has shown no interest in selling control of the Knicks.',
            whyItMatters: 'A separation gives each franchise independent capital-raising capacity — including the ability to sell minority interests without forcing investors to buy exposure to both sports. The Knicks have been discussed as a target for global capital, including Middle Eastern money.',
            signalText: 'MSG Sports filed with the SEC to split the Knicks and Rangers into two separate publicly traded companies.',
            sourceName: 'Sports Business Journal',
            sourceUrl: 'https://www.sportsbusinessjournal.com/Articles/2026/05/18/msg-sports-takes-initial-steps-for-proposed-split-of-knicks-rangers-businesses/',
            publishedDate: '2026-05-18'
          },
          {
            order: 2,
            tag: 'M&A · Gaming',
            section: 'sports',
            accentText: '$17.6B',
            headline: 'Caesars Entertainment Sold to Tilman Fertitta in a $17.6 Billion Deal',
            emailSummary: 'Billionaire hospitality operator <strong>Tilman Fertitta</strong> is acquiring <strong>Caesars Entertainment</strong> for <strong>$31 per share</strong> — a <strong>49% premium</strong> over its pre-rumor price — in a deal totaling approximately <strong>$17.6 billion</strong> including assumed debt. The combined entity spans <strong>60 casino resorts</strong>, more than <strong>200 William Hill sports betting locations</strong>, and over <strong>600 Fertitta Entertainment outlets</strong>. Shareholder approval is required; competing bids are permitted through <strong>July 11</strong>. Caesars traces its roots to 1930s Reno.',
            whyItMatters: 'Fertitta is consolidating two major gaming operators — including the William Hill sports betting network — into a single entity at a time when Las Vegas is repositioning as a premier live sports destination. The 49% premium sets a new comp for Strip asset valuations.',
            signalText: 'Tilman Fertitta agreed to acquire Caesars Entertainment for approximately $17.6 billion including assumed debt.',
            sourceName: 'ABC News',
            sourceUrl: 'https://abcnews.com/US/wireStory/caesars-entertainment-las-vegas-strip-icon-sold-6-133402453',
            publishedDate: '2026-05-28'
          },
          {
            order: 3,
            tag: 'Media Rights · Streaming',
            section: 'sports',
            accentText: '$500M',
            headline: 'CFL Signs 6-Year Deal with Bell Media, DAZN, and YouTube Worth ~$500 Million',
            emailSummary: 'The <strong>CFL</strong> announced a six-year broadcast agreement with <strong>Bell Media</strong> (TSN/CTV), <strong>DAZN</strong>, and <strong>YouTube</strong> worth approximately <strong>$500 million</strong> — the league\'s largest media deal ever. <strong>TSN</strong> retains 60 of 81 regular-season games plus playoffs and the Grey Cup. <strong>DAZN Canada</strong> exclusively carries Saturday Night Football (~21 games/season) and becomes the global broadcaster outside Canada and the U.S. <strong>YouTube</strong> gets live pre-season games, CFL combine coverage, and an All-Access unscripted series. The previous <strong>TSN deal</strong> averaged <strong>$50 million per year</strong>.',
            whyItMatters: 'A three-partner structure with a traditional broadcaster, a streaming service, and a digital platform is the most diversified broadcast architecture in Canadian sports history. DAZN\'s global rights mandate gives the CFL its first serious international distribution infrastructure.',
            signalText: 'The CFL signed a six-year, $500 million broadcast deal — the largest media agreement in league history.',
            sourceName: 'CBC',
            sourceUrl: 'https://www.cbc.ca/sports/football/cfl/cfl-broadcast-deal-may-2026-9.7214764',
            publishedDate: '2026-05-28'
          },
          {
            order: 4,
            tag: 'Media Rights · Women\'s Sports',
            section: 'sports',
            accentText: '183 matches',
            headline: 'CBS Sports Acquires U.S. Rights to Barclays Women\'s Super League Through 2029–30',
            emailSummary: '<strong>CBS Sports</strong> secured multi-year English-language U.S. broadcasting rights to the <strong>Barclays Women\'s Super League</strong>, England\'s top women\'s division, through the <strong>2029–30 season</strong> beginning September 2026. <strong>Paramount+</strong> will stream all <strong>183 matches per season</strong> — the most ever available under the competition\'s newly expanded format. One match per week airs on <strong>CBS Sports Network</strong>, with select fixtures on the <strong>CBS Sports Golazo Network</strong>. The WSL joins a CBS portfolio that includes the <strong>NWSL</strong> and <strong>UEFA Women\'s Champions League</strong>.',
            whyItMatters: 'CBS is consolidating women\'s soccer rights across three distinct tiers: domestic (NWSL), top European club competition (UWCL), and top European domestic league (WSL). Streaming all 183 WSL matches on Paramount+ makes it the de facto home of women\'s club football in the U.S.',
            signalText: 'CBS Sports acquired U.S. broadcast rights to all 183 Barclays Women\'s Super League matches per season through 2029–30.',
            sourceName: 'CBS Sports',
            sourceUrl: 'https://www.cbssports.com/soccer/news/cbs-sports-lands-barclays-womens-super-league-soccer-tv-rights/',
            publishedDate: '2026-05-28'
          },
          {
            order: 5,
            tag: 'Tech · Live Sports',
            section: 'sports',
            accentText: '15 iPhones',
            headline: 'Apple Shoots an Entire MLS Match Using 15 iPhone 17 Pro Max Cameras',
            emailSummary: '<strong>Apple</strong> captured a complete professional soccer match — <strong>LA Galaxy vs. Houston Dynamo</strong> at Dignity Health Sports Park — using <strong>15 iPhone 17 Pro Max</strong> units. Cameras recorded in <strong>Apple Log 2</strong> format at <strong>1080p60</strong> via the <strong>Blackmagic Camera App</strong>, with feeds sent live to an on-site production truck. Some rigs were paired with <strong>Fujinon broadcast lenses valued at ~$265,000</strong>; goal net and elevated pole positions captured angles unavailable to traditional broadcast cameras.',
            whyItMatters: 'If smartphone hardware can deliver broadcast-ready live sports production, it compresses the infrastructure cost of covering live sports — particularly for emerging leagues and international markets where full broadcast deployments are cost-prohibitive.',
            signalText: 'Apple used 15 iPhone 17 Pro Max units to broadcast an entire MLS professional soccer match end-to-end.',
            sourceName: 'PetaPixel',
            sourceUrl: 'https://petapixel.com/2026/05/26/how-apple-shot-an-entire-mls-game-using-only-iphone/',
            publishedDate: '2026-05-26'
          },
          {
            order: 6,
            tag: 'Live Events · Expansion',
            section: 'sports',
            headline: 'SailGP Signs Rome as Italy Grand Prix Host in Three-Year Deal',
            emailSummary: '<strong>SailGP</strong> confirmed <strong>Rome</strong> as the host city for the <strong>Italy Sail Grand Prix</strong> under a <strong>three-year initial agreement</strong>, with the inaugural event scheduled for <strong>September 11–12, 2027</strong> at a purpose-built race stadium at <strong>Porto di Roma</strong>. The event marks Italy\'s return to SailGP hosting since the 2023–24 season. It is part of a <strong>13-event 2027 season calendar</strong>. SailGP CEO <strong>Russell Coutts</strong> cited Rome\'s cultural heritage and modern infrastructure as central to the selection.',
            whyItMatters: 'A three-year hosting deal signals SailGP\'s shift toward long-term venue partnerships — the same capital-efficient model used by F1 and premium motorsport to lock in civic investment and sponsorship certainty across multiple seasons.',
            signalText: 'SailGP signed a three-year hosting agreement with Rome for an annual Italy Sail Grand Prix beginning September 2027.',
            sourceName: 'Sportcal',
            sourceUrl: 'https://www.sportcal.com/event/sailgp-confirms-rome-as-host-for-italy-sail-grand-prix/',
            publishedDate: '2026-05-26'
          },
          {
            order: 7,
            tag: 'IP · AI · Media',
            section: 'entertainment',
            headline: 'CNN Sues Perplexity in Federal Court for Unlawful Distribution of Copyrighted Content',
            emailSummary: '<strong>CNN</strong>, owned by <strong>Warner Bros. Discovery</strong>, filed suit against <strong>Perplexity</strong> in New York federal court, alleging the AI search engine unlawfully copied <strong>thousands of CNN stories, videos, and images</strong> and distributes "identical or substantially similar" competing content. CNN seeks unspecified monetary damages and a court order blocking further violations. Perplexity — described as "valued at tens of billions of dollars" — also faces suits from the <strong>New York Times</strong>, <strong>Reddit</strong>, and <strong>Dow Jones</strong>. <strong>Anthropic</strong> settled a similar case last year for <strong>$1.5 billion</strong>.',
            whyItMatters: 'Each new lawsuit raises the legal cost basis of the AI search model — and Anthropic\'s $1.5B settlement has established the first concrete price signal for what copyright infringement in the AI industry costs.',
            signalText: 'CNN filed a federal lawsuit against Perplexity alleging the AI firm unlawfully copied thousands of CNN stories, videos, and images.',
            sourceName: 'Reuters',
            sourceUrl: 'https://www.reuters.com/legal/litigation/cnn-files-suit-against-perplexity-alleging-unlawful-content-distribution-2026-05-28/',
            publishedDate: '2026-05-28'
          },
          {
            order: 8,
            tag: 'IP · Brand Partnership',
            section: 'entertainment',
            accentText: '150 pieces',
            headline: 'Bad Bunny and Zara Launch \'Benito Antonio\' — a 150-Piece Global Capsule Collection',
            emailSummary: '<strong>Bad Bunny</strong> and <strong>Zara</strong> launched <strong>"Benito Antonio"</strong> — named after the artist\'s real name, <strong>Benito Antonio Martínez Ocasio</strong> — a <strong>150-piece capsule collection</strong> inspired by his Puerto Rican identity and personal aesthetic. Creative direction by <strong>Janthony Oliveras</strong>; campaign visuals by Paris-based studio <strong>M/M</strong>. Available globally in select Zara stores and online. Bad Bunny\'s prior commercial collaborations include <strong>Adidas, Crocs, Gucci, Jacquemus, and Calvin Klein</strong>.',
            whyItMatters: 'Bad Bunny is the highest-streaming artist in the world for multiple consecutive years — a 150-piece global collection with Zara, one of the world\'s largest fashion retailers, tests how far his IP extends beyond music into durable consumer goods at commercial scale.',
            signalText: 'Bad Bunny and Zara launched a 150-piece global capsule collection named after the artist\'s real name.',
            sourceName: 'Quien',
            sourceUrl: 'https://www.quien.com/espectaculos/2026/05/20/bad-bunny-lanza-su-coleccion-con-zara-inspirada-en-sus-raices-boricuas',
            publishedDate: '2026-05-20'
          },
          {
            order: 9,
            tag: 'Entertainment · Box Office',
            section: 'entertainment',
            accentText: '$81M',
            headline: '\'Backrooms\' Opens at $81M, Setting A24\'s All-Time Record on a $10 Million Budget',
            emailSummary: '<strong>\'Backrooms\'</strong>, directed by <strong>Kane Parsons</strong> (age 20), opened with <strong>$81 million</strong> from <strong>3,442 theaters</strong> — setting <strong>A24\'s all-time opening weekend record</strong> — against a production budget of approximately <strong>$10 million</strong>. The film earned <strong>$118 million globally</strong> in its opening frame. <strong>85% of the audience was under 35</strong>; over <strong>50% were 25 or younger</strong>. Parsons became the <strong>youngest filmmaker ever to have a #1 box office film</strong>. Disney\'s <strong>\'The Mandalorian and Grogu\'</strong> dropped <strong>70%</strong> in its second weekend.',
            whyItMatters: 'A $10M budget delivering $81M domestic and $118M global in opening weekend — alongside \'Obsession\' ($1M budget, $106M domestic) — signals that creator-economy directors with built-in digital audiences are repricing Hollywood\'s production cost assumptions.',
            signalText: '\'Backrooms\' earned $81 million in its opening weekend against a $10 million production budget, setting A24\'s all-time opening record.',
            sourceName: 'Variety',
            sourceUrl: 'https://variety.com/2026/film/box-office/backrooms-box-office-record-opening-weekend-obsession-jumps-star-wars-crumbles-1236763355/',
            publishedDate: '2026-05-31'
          }
        ]
      }

    ]
  }

];
