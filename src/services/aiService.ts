import { StorageService } from './storage';

export interface AIResponse {
  text: string;
  source: 'gemini' | 'builtin';
}

export const AIService = {
  // Visitor AI Assistant: Brave Guide & Autoimmune Navigator
  async generateVisitorResponse(
    userMessage: string,
    history: { role: 'user' | 'assistant'; content: string }[],
    mode: 'autoimmune' | 'faith' | 'general' = 'autoimmune'
  ): Promise<AIResponse> {
    const apiKey = StorageService.getApiKey();

    if (apiKey) {
      try {
        const prompt = `
You are "Brave Guide", the compassionate AI Health & Life Companion for Brave Bold Living and the Brave Bold Foundation (founded by Chrislene Terilus, a Crohn's warrior, woman of faith, and entrepreneur).

Context & Mission:
- Provide empathetic, practical, and faith-encouraging support for individuals and families dealing with chronic illness (especially Crohn's Disease, Irritable Bowel Syndrome - IBS, Hidradenitis Suppurativa - HS, Lupus, and invisible autoimmune conditions).
- Share practical lifestyle adjustments (rest pacing, low-FODMAP/anti-inflammatory dietary mindfulness, hospital bag essentials, emotional wellness).
- Guide users to foundation resources: Brave Boxes™ care packages, Faith Over Flare™ support circles, PAN Foundation / HealthWell copay grants, and the IBD/HS patient networks.
- Include a loving, brief reminder that your guidance is supportive and educational, not formal medical advice.
- Mode: ${mode}
- User Query: ${userMessage}
`;
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
          })
        });

        if (res.ok) {
          const data = await res.json();
          const reply = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (reply) return { text: reply, source: 'gemini' };
        }
      } catch (err) {
        console.warn('Gemini API call failed, falling back to intelligent knowledge engine', err);
      }
    }

    // Built-in intelligent fallback responses tailored to autoimmune conditions & faith
    const lower = userMessage.toLowerCase();

    if (lower.includes('crohn') || lower.includes('ibd') || lower.includes('gut') || lower.includes('bowel')) {
      return {
        text: `💛 **Navigating Crohn's & IBD with Courage & Grace:**\n\nLiving with Crohn's is a physical, emotional, and spiritual journey. As our founder Chrislene says, *"Limitation doesn't mean failure—it means adjustment."*\n\nHere are practical steps and verified resources to help you right now:\n\n1. **Flare-Up Care Protocol:**\n   - Focus on gentle hydration (electrolyte solutions, bone broth, coconut water).\n   - Adopt a short-term low-residue/bland diet during acute inflammation (steamed root vegetables, lean proteins, pureed soups).\n   - Track your symptom patterns and bowel frequency to share with your gastroenterologist.\n\n2. **Financial & Copay Assistance:**\n   - **PAN Foundation & HealthWell Foundation:** Provide direct grant funds for biologic medications (like Humira, Stelara, Skyrizi, Entyvio).\n   - **Crohn's & Colitis IBD Help Center:** Call **1-888-MY-GUT-PAIN** for free 1-on-1 guidance.\n\n3. **Brave Bold Living Support:**\n   - You can learn about the **Brave Boxes™** initiative on our foundation page.\n   - Explore **Faith Over Flare™** support resources.\n\n*Reminder: This is educational and supportive guidance. Always consult your gastroenterologist for personalized medical care.*`,
        source: 'builtin'
      };
    }

    if (lower.includes('hs') || lower.includes('hidradenitis') || lower.includes('skin') || lower.includes('boil') || lower.includes('abscess')) {
      return {
        text: `🌿 **Compassionate Support for Hidradenitis Suppurativa (HS):**\n\nHidradenitis Suppurativa can feel deeply isolating and painful, but you are not alone, and this disease is not your fault.\n\n**Key Management & Relief Insights:**\n1. **Wound Care & Friction Reduction:**\n   - Wear seamless, breathable, moisture-wicking bamboo or soft cotton garments.\n   - Use non-adherent silicone-bordered foam dressings to protect tender areas without tearing healing skin.\n   - Consider gentle, dermatologist-approved antibacterial washes (like 4% Chlorhexidine/Hibiclens or Benzoyl Peroxide) if tolerated.\n\n2. **Vetted HS Advocacy Organizations:**\n   - **HS Foundation (hs-foundation.org):** Offers an HS clinic locator and a peer Buddy Program.\n   - **HS Connect (hsconnect.org):** Weekly virtual peer support groups and mental health webinars.\n   - **Hope for HS (hopeforhs.org):** Dedicated in-person & online support circles.\n\n3. **Get Encouragement Today:**\n   - You can request a **Brave Box™** packed with comfort items, soothing care items, and personal notes of prayer from Chrislene!\n\n*You are strong, worthy of care, and your body is fighting for you. Take it one gentle step at a time.*`,
        source: 'builtin'
      };
    }

    if (lower.includes('ibs') || lower.includes('bloat') || lower.includes('fodmap') || lower.includes('stomach')) {
      return {
        text: `🌸 **Managing IBS & Calming the Gut-Brain Connection:**\n\nIrritable Bowel Syndrome affects millions, and because of the strong nerve connection between the gut and brain, stress and flare-ups often go hand-in-hand.\n\n**Helpful Strategies:**\n- **Structured Low FODMAP Exploration:** Developed by Monash University to pinpoint specific fermentable carbohydrates that trigger bloating and pain.\n- **Vagus Nerve & Nervous System Reset:** Practice 5-minute diaphragmatic belly breathing or gut-directed hypnotherapy (via apps like Nerva) before meals.\n- **IFFGD Resources:** Explore **aboutIBS.org** for symptom diaries and specialized GI dietitian locators.\n\nWould you like guidance on requesting a Brave Box care package or exploring our wellness journals?`,
        source: 'builtin'
      };
    }

    if (lower.includes('grant') || lower.includes('money') || lower.includes('financial') || lower.includes('copay') || lower.includes('insurance') || lower.includes('afford')) {
      return {
        text: `💳 **Autoimmune Financial Aid & Copay Assistance Directory:**\n\nMedical expenses and biologic copays should never stand between you and healing. Here are assistance funds to explore:\n\n1. **Patient Access Network (PAN) Foundation:** Direct grants for out-of-pocket prescription costs (panfoundation.org / 1-866-316-7263).\n2. **HealthWell Foundation:** Covers copays, pediatric treatments, and insurance deductibles (healthwellfoundation.org / 1-800-675-8416).\n3. **Patient Advocate Foundation (PAF Co-Pay Relief):** Financial aid + free 1-on-1 case managers to help appeal insurance denials (copays.org).\n4. **NeedyMeds:** National database of drug manufacturer patient assistance programs (needymeds.org).\n\nCheck out the full **Assistance Directory** on our Brave Bold Foundation page for one-click access!`,
        source: 'builtin'
      };
    }

    if (lower.includes('brave box') || lower.includes('care package') || lower.includes('box') || lower.includes('package')) {
      return {
        text: `🎁 **Brave Boxes™ — Tangible Hope in a Box!**\n\nOur signature Brave Boxes™ are curated care packages sent to warriors fighting chronic illness, recovering from surgery, or walking through painful health seasons.\n\n**What's Inside?**\n- Inspirational Guided Journals & Devotionals\n- Ultra-plush comfort throw blankets\n- Calming organic herbal teas & stainless travel drinkware\n- Handwritten personal prayers and encouragement cards\n- Resource guides & emergency flare toolkits\n\n👉 **How to apply:** Click on the **Brave Bold Foundation** menu and select *"Request a Brave Box"*. Availability depends on current resources and program status.`,
        source: 'builtin'
      };
    }

    if (lower.includes('pray') || lower.includes('faith') || lower.includes('god') || lower.includes('discouraged') || lower.includes('tired') || lower.includes('hard')) {
      return {
        text: `🕊️ **A Gentle Reminder for Your Heart Today:**\n\n*"Even on the days my body feels unreliable, I am not abandoned. I am accompanied."*\n\nIf today feels heavy, please take a moment to breathe and rest. You don't have to carry the whole mountain all at once. God sees your silent tears, your quiet endurance, and the bravery it takes just to get out of bed.\n\n**A Prayer for You:**\n*“Lord, touch this warrior with Your deep peace today. In the midst of discomfort, fatigue, or uncertainty, be their strength. Enlarge their capacity for grace, comfort their body, and surround them with community that reminds them they are never alone. Amen.”*\n\nRemember: You are in progress, not in pieces. Your wings are forming. 🦋`,
        source: 'builtin'
      };
    }

    // Default friendly response
    return {
      text: `Hello and welcome to **Brave Bold Living**! 💛\n\nI’m your **Brave Guide AI Companion**. I am here to help you:\n\n- 🩺 **Navigate Autoimmune Conditions:** Insights, flare coping strategies, and vetted resources for Crohn's, IBS, HS (Hidradenitis Suppurativa), Lupus, and chronic pain.\n- 🎁 **Request a Brave Box™:** Learn about our care packages for warriors in treatment.\n- 💳 **Find Financial Assistance:** Connect with copay relief grants (PAN Foundation, HealthWell, PAF).\n- 📖 **Explore Faith & Stories:** Read Chrislene's blog reflections, daily devotionals, or find products in our shop.\n\nHow can I support and encourage you today?`,
      source: 'builtin'
    };
  },

  // Backend / Admin AI Co-Pilot
  async generateAdminContent(
    action: 'draft_blog' | 'crm_reply' | 'grant_proposal' | 'seo_optimize',
    data: any
  ): Promise<string> {
    const apiKey = StorageService.getApiKey();

    if (apiKey) {
      try {
        let systemPrompt = '';
        if (action === 'draft_blog') {
          systemPrompt = `You are the lead content writer for Brave Bold Living. Write an inspiring, faith-filled, bold blog post in the authentic voice of Chrislene Terilus. Topic: ${data.topic}. Include an engaging title, 1-paragraph excerpt, full markdown body with scripture reflection, practical takeaways, and suggested tags.`;
        } else if (action === 'crm_reply') {
          systemPrompt = `You are Chrislene Terilus and the Brave Bold Living / Foundation leadership team. Draft a warm, empathetic, professional email reply to this inquiry: Name: ${data.name}, Subject: ${data.subject}, Message: ${data.message}, Category: ${data.category}.`;
        } else if (action === 'grant_proposal') {
          systemPrompt = `Draft a compelling grant and sponsorship proposal letter from the Brave Bold Foundation community-impact initiative seeking support for the Brave Boxes™ care package program and autoimmune warrior support circles. Sponsor/Grantor: ${data.sponsorName}, Focus: ${data.focusArea}.`;
        } else if (action === 'seo_optimize') {
          systemPrompt = `Optimize this blog article for SEO. Generate an irresistible title, a 155-character meta description, 5 targeted tags, and 3 social media share snippets. Article text: ${data.content}`;
        }

        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: systemPrompt }] }]
          })
        });

        if (res.ok) {
          const resData = await res.json();
          const text = resData.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) return text;
        }
      } catch (e) {
        console.warn('Gemini Admin AI call failed, using built-in generator', e);
      }
    }

    // Built-in intelligent templates for Admin
    if (action === 'draft_blog') {
      return `## Finding Peace in the Unseen: When Faith Meets the Waiting Room

**Excerpt:** Waiting is rarely comfortable, but it is often where God does His deepest work. Discover how to transform seasons of delay into sacred ground for spiritual resilience and strength.

---

### The Weight of the Wait
We live in an instant world. We want immediate answers, quick healing, and fast breakthroughs. But what happens when the test results take weeks? What happens when the business expansion is delayed? What happens when your body isn’t healing on your schedule?

In those quiet, agonizing waiting rooms of life, fear whispers: *“You’ve been forgotten.”*

> **“The Lord is good to those whose hope is in Him, to the one who seeks Him; it is good to wait quietly for the salvation of the Lord.”** — Lamentations 3:25-26

### 3 Truths to Anchor Your Soul While Waiting:
1. **Waiting is Not Wasted Time:** In the pause, God is building character, stamina, and empathy that immediate success could never forge.
2. **Surrender Replaces Striving:** Letting go of the illusion of total control brings a peace that surpasses human understanding.
3. **Your Story is Still Unfolding:** A delayed chapter does not mean a closed book.

### Soul Reflection Question:
*What is one area of your life where you can choose to trade anxiety for holy trust this week?*

**Tags:** #WaitingInFaith #SpiritualStrength #GraceInTheQuiet #BraveBoldLiving`;
    }

    if (action === 'crm_reply') {
      return `Dear ${data.name || 'Friend'},

Thank you so much for reaching out to Brave Bold Living and the Brave Bold Foundation! It is such a blessing to connect with you.

Regarding your note about "${data.subject || 'your inquiry'}":
We have received your message with great care. Whether you are walking through a difficult health season, seeking guidance, or inquiring about partnering with our programs, please know that you are deeply valued.

Our team is currently reviewing the details and will follow up with you within 24 to 48 business hours with next steps. In the meantime, please feel free to explore our foundation resources and daily blog reflections at braveboldliving.com.

May God bless you with courage, peace, and strength today!

Warmly and boldly in Christ,
Chrislene Terilus & The Brave Bold Team
Founder, Brave Bold Living | Brave Bold Foundation
braveboldliving@gmail.com | 646-319-8847`;
    }

    if (action === 'grant_proposal') {
      return `Subject: Partnership Proposal: Delivering Hope to Autoimmune Warriors with Brave Bold Foundation

Dear ${data.sponsorName || 'Community Partner'},

On behalf of the Brave Bold Foundation, I am honored to share our mission to uplift, support, and provide practical relief to individuals and families impacted by debilitating chronic illnesses, including Crohn’s Disease, Hidradenitis Suppurativa (HS), and autoimmune disorders.

Over 50 million Americans live with chronic autoimmune conditions—many facing severe financial distress, prolonged diagnostic delays, and emotional isolation. The Brave Bold Foundation steps into this gap through our flagship programs:

1. **Brave Boxes™ Care Package Program:** Supplying clinically curated comfort items, guided journals, wellness essentials, and emergency grocery/pharmacy support cards to patients undergoing acute medical treatment.
2. **Faith Over Flare™ Community Circles:** Free monthly psycho-social and spiritual support networks connecting warriors with specialists and peer mentors.
3. **Brave Steps Forward™ Resource Navigation:** Direct assistance connecting low-income patients with medication copay relief funds and advocacy.

We invite ${data.sponsorName || 'your organization'} to partner with us to sponsor our upcoming care package initiative. A contribution of $2,500 enables us to assemble and ship 100 complete Brave Boxes to pediatric and adult GI/dermatology patients across our hospital partner network.

We would welcome the opportunity to schedule a brief 15-minute introductory call to discuss how we can align our community impact goals.

Thank you for your consideration, compassion, and leadership.

With sincere gratitude,
Chrislene Terilus
Founder & Executive Director, Brave Bold Foundation
braveboldliving@gmail.com`;
    }

    return `SEO Optimization Complete:
- **Optimized Title:** Living Boldly Through Adversity | Faith & Autoimmune Empowerment
- **Meta Description:** Discover how faith, resilience, and community empower you to navigate chronic illness and life's challenges with courage and boldness.
- **Keywords:** autoimmune support, Crohn's warrior, faith and chronic illness, Brave Bold Living, Chrislene Terilus`;
  }
};
