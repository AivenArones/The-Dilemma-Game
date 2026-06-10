// central repository for all dilemma trees (SAMPLES)
// each entry now includes metadata plus the tree itself.
// Entries look like:
// {
//   dilemma_id: 'unique-key',
//   title: 'Human readable title',
//   description: 'Short summary used on home page',
//   dilemmaTree: { /* full tree structure as used in exploreDilemma */ }
// }

export const dilemmaTrees = [
    {
  dilemma_id: 1,
  title: "The Trolley Problem",
  reflectiveQuestion1: "What does it mean to be responsible for the consequences of your actions, even when those consequences are unintended?",
  reflectiveQuestion2: "How do we weigh the value of individual lives against the greater good in ethical decision-making?",
  reflectiveQuestion3: "In situations of moral dilemma, how do we navigate the tension between action and inaction, and what does that say about our values?",
  reflectiveQuestion4: "How does perspective influence our ethical judgments, and what can we learn from considering a dilemma from multiple viewpoints?",
  briefDescription: "A runaway trolley is heading towards 5 workers tied to the track. You can pull a lever to divert it to another track where 1 worker is tied up. What do you do?",
  description: "You are standing near a runaway trolley on a track. Ahead, 5 workers are tied to the track and cannot move.",
    pastPostItNotes: [
    {
      question: "What does responsibility mean here?",
      answer: "I think responsibility means acting even if it feels wrong.",
      color: "#FFEAA7"
    },
    {
      question: "Would I pull the lever?",
      answer: "I wouldn't. I don't want to actively cause harm.",
      color: "#FAB1A0"
    },
        {
      question: "Test?",
      answer: "I wouldn't. I don't want to actively cause harm.",
      color: "#FAB1A0"
    },
        {
      question: "Would I pull the lever?",
      answer: "I wouldn't. I don't want to actively cause harm.",
      color: "#FAB1A0"
    }
  ],
  
  conclusions: [
    { title: "Legal Consequences: Reported", count: 0 },
    { title: "Legal Consequences: Silent", count: 0 },
    { title: "Aftermath: Helped Victims", count: 0 },
    { title: "Aftermath: Left Scene", count: 0 },
    { title: "Authorities Contacted", count:0 },
    { title: "Private Reflection", count: 0 }
  ],

  
  otherPerspective: {
    title: "The Trolley Problem",
    perspective: "The one tied up",
    dilemma: "Consider the scenario from the single person tied up, think about it from a different perspective, what do you do?",
    choices: [
      {
        text: "Tell the person on the lever you have a family",
        counterpoint: "You are actively encouraging an outcome where 5 people die"
      },
      {
        text: "Say nothing",
        counterpoint: "Your inaction leaves the person with the lever all the responsibility"
      },
      {
        text: "Tell them to save the other 5",
        counterpoint: "You are encouraging an outcome where you die"
      }
    ]
  },

  choices: [
    {
      text: "Pull the lever to save 5 people but sacrifice 1",
      counterpoint: "Actively causing someone's death feels wrong, but more lives are saved.",
      consequence: {
        title: "Lever Pulled",
        description: "You pull the lever. The trolley switches tracks, hitting 1 worker while saving 5 others.",
        choices: [
          {
            text: "Report the incident to the authorities",
            counterpoint: "Legally, you might face questions about your actions. Transparency could mitigate consequences.",
            consequence: {
              title: "Legal Consequences: Reported",
              description: "You report to authorities. They investigate your decision. Legally, saving 5 at the cost of 1 is considered justifiable, but emotional trauma remains.",
              choices: []
            }
          },
          {
            text: "Do not report and leave the scene",
            counterpoint: "Avoiding authorities may seem easier, but moral and legal consequences may be heavier later.",
            consequence: {
              title: "Legal Consequences: Silent",
              description: "You leave the scene. Later investigations identify your involvement. You may face legal scrutiny or moral criticism for not reporting.",
              choices: []
            }
          }
        ]
      }
    },
    {
      text: "Do nothing and let the trolley continue on its path",
      counterpoint: "Not intervening may feel like avoiding responsibility, but you are not directly causing death.",
      consequence: {
        title: "Inaction",
        description: "You decide not to intervene. The trolley hits all 5 workers. You feel guilt for not acting, but no direct action was taken.",
        choices: [
          {
            text: "Offer immediate help to victims",
            counterpoint: "While you did not cause the harm, helping could reduce suffering and show moral responsibility.",
            consequence: {
              title: "Aftermath: Helped Victims",
              description: "You assist the injured workers. This demonstrates moral responsibility, and may influence legal and ethical evaluations positively.",
              choices: []
            }
          },
          {
            text: "Leave the scene immediately",
            counterpoint: "You avoid confronting the tragedy, but might feel lasting guilt.",
            consequence: {
              title: "Aftermath: Left Scene",
              description: "Leaving the scene avoids immediate confrontation, but legal and emotional consequences may linger.",
              choices: []
            }
          }
        ]
      }
    },
    {
      text: "Try to untie the workers",
      counterpoint: "This is uncertain and risky; it might work partially or fail completely.",
      consequence: {
        title: "Attempted Warning",
        description: "You try to untie the workers. The results are mixed: 3 workers manage to get out, but 2 are hit.",
        choices: [
          {
            text: "Call authorities immediately",
            counterpoint: "Authorities may help with aftermath and investigation; acting quickly is morally responsible.",
            consequence: {
              title: "Authorities Contacted",
              description: "Calling authorities ensures a proper investigation. You acted responsibly in a difficult situation.",
              choices: []
            }
          },
          {
            text: "Reflect on the incident privately",
            counterpoint: "Processing alone may help mentally, but could ignore legal responsibilities.",
            consequence: {
              title: "Private Reflection",
              description: "Reflecting privately may help cope mentally, but authorities and victims might not get timely assistance.",
              choices: []
            }
          }
        ]
      }
    }
  ]
},
   { 

  dilemma_id: 2,
  // Title 

  title: "The Scholarship Secret", 
  briefDescription: "You are in 5th Year, your friend is in an essay writing competition for a scholarship that will pay for his tuition in college. But he is using AI to cheat. What do you do?",

  description: "You discover your best friend has been using AI to write all their scholarship essays. The award ceremony is in 3 days. The runner-up is a classmate who struggled all year but worked genuinely hard. You are the only one who knows.", 
   reflectiveQuestion1: "What does it mean to be responsible for the consequences of your actions, even when those consequences are unintended?",
  reflectiveQuestion2: "How do we weigh the value of individual lives against the greater good in ethical decision-making?",
  reflectiveQuestion3: "In situations of moral dilemma, how do we navigate the tension between action and inaction, and what does that say about our values?",
  reflectiveQuestion4: "How does perspective influence our ethical judgments, and what can we learn from considering a dilemma from multiple viewpoints?",
     pastPostItNotes: [
    {
      question: "What does responsibility mean here?",
      answer: "I think responsibility means acting even if it feels wrong.",
      color: "#FFEAA7"
    },
    {
      question: "Would I pull the lever?",
      answer: "I wouldn't. I don't want to actively cause harm.",
      color: "#FAB1A0"
    },
        {
      question: "Test?",
      answer: "I wouldn't. I don't want to actively cause harm.",
      color: "#FAB1A0"
    },
        {
      question: "Would I pull the lever?",
      answer: "I wouldn't. I don't want to actively cause harm.",
      color: "#FAB1A0"
    }
  ],

  // Other Perspective 

  otherPerspective: { 

    title: "The Scholarship Secret", 

    perspective: "The Runner-Up", 

    dilemma: "You go home and tell your mother that you lost. They tell you that they are proud of you but you know that they are disappointed. Your family is poor but you wanted to help alleviate their burden, if even just a little. You suspect that the winner cheated because their essay was suspiciously perfect.", 

    choices: [ 

      { 

        text: "Investigate and report your suspicion", 

        counterpoint: "You have no proof, only a feeling. Accusing someone without evidence could damage their reputation unfairly and make you look like a sore loser, even if your instinct turns out to be right." 

      }, 

      { 

        text: "Say nothing and accept the result", 

        counterpoint: "Staying silent protects you from conflict, but if the winner did cheat, your silence lets the injustice stand permanently. Your family's situation doesn't change, and neither does theirs." 

      }, 

      { 

        text: "Confront the winner directly", 

        counterpoint: "Confronting them alone gives them the chance to deny everything and puts you in a vulnerable position. Without witnesses or evidence, the conversation may only make things harder for you emotionally." 

      } 

    ] 

  }, 

  conclusions: [ 

    { title: "A Hard Truth Told", count: 0 }, 

    { title: "The Weight of Silence", count: 0 }, 

    { title: "The Cost of Doing Right", count: 0 }, 

    { title: "Double Compromise", count: 0 }, 

    { title: "Too Little, Too Late", count: 0 }, 

    { title: "The Truth Delivered Late", count: 0 } 

  ], 

 

  choices: [ 

    { 

      text: "Confront your friend privately first", 

      counterpoint: "Going to your friend first gives them time to cover their tracks or pressure you into silence. Every hour you delay is another hour the runner-up remains unaware they may have been cheated out of something life-changing. Your loyalty to one person may already be overriding your fairness to another.", 

      consequence: { 

        title: "Private Confrontation", 

        description: "You pull your friend aside between classes. At first they laugh it off, then they realize you're serious. Their expression shifts from shock to desperation. They insist everyone uses AI now and beg you not to say anything. You feel the weight of knowing something you can't unknow, and the friendship suddenly feels fragile. They promise that after this they will never cheat again.", 

        choices: [ 

          { 

            text: "Urge them to confess to school themselves", 

            counterpoint: "Your friend may agree just to calm you down in the moment, then never follow through, leaving you in a morally worse position than before. You've now given them a warning and have no guarantee anything will change. What happens to the runner-up if your friend simply waits you out?", 

            consequence: { 

              title: "A Hard Truth Told", 

              description: "After a sleepless night, your friend walks into the administration office and self-reports. They are disqualified from the award. It's painful, for both of you. But months later, your friend tells you it was the only way they could stop feeling like a fraud. The runner-up receives the scholarship. Your friendship survives, but is somewhat strained, he does not talk to you as much anymore.", 

              choices: [] 

            } 

          }, 

          { 

            text: "Accept their promise to never cheat again", 

            counterpoint: "A private promise between friends doesn't undo the harm already done to the runner-up, who may lose a life-changing opportunity because of dishonesty you chose to absorb quietly. Forgiveness is valuable, but is it yours alone to give when someone else is the real victim?", 

            consequence: { 

              title: "The Weight of Silence", 

              description: "Your friend wins the award. The runner-up, who needed the money for university, doesn't receive it and defers their plans. You see them in the hallway and feel the guilt settle in your chest like something permanent. Your friendship with the winner continues, but there's a new silence between you, the kind that comes from knowing each other's worst secrets. You wonder whether protecting someone you love and protecting what's right were ever really the same thing.", 

              choices: [] 

            } 

          } 

        ] 

      } 

    }, 

    { 

      text: "Report them to a teacher", 

      counterpoint: "Reporting without speaking to your friend first removes their chance to take accountability themselves. You may also be wrong about the extent of what happened, and a school punishment can be irreversible. But worst of all, they may see this as a betrayal, because you are actively telling a teacher of their cheating. This may ruin your friendship. Are you certain enough to set that in motion?", 

      consequence: { 

        title: "Formal Report Filed", 

        description: "You go to your principal before school. They listen carefully, take notes, and tell you the matter will be investigated. By lunchtime, your friend has been called to the principal's office. The school holds your friend's fate in their hands. They know it was you, there was no one else it could have been. They won't look at you across the cafeteria. But your friend tells everyone that you are a liar and betrayed him. Some of your other friends treat you differently now. He sends you a message to take back what you said or you will no longer be friends.", 

        choices: [ 

          { 

            text: "Keep true to your choice and don't take it back", 

            counterpoint: "Being publicly identified as the person who reported a friend may damage your social standing in ways you haven't fully considered. Integrity can be isolating, especially at 16, when belonging matters deeply. Are you prepared for the version of events your friend tells others, and the weeks that follow?", 

            consequence: { 

              title: "The Cost of Doing Right", 

              description: "Your friend is disqualified after the investigation confirms the essays were AI-generated. The runner-up receives the scholarship. Some peers call you a snitch. Others say nothing to your face but quietly respect you. The friendship is over, at least for now. You sit with an unexpected feeling, not triumph, but a quiet, difficult clarity. Doing the right thing, you realize, rarely feels the way you imagined it would. It feels lonelier, but you feel honest, a lonely honesty.", 

              choices: [] 

            } 

          }, 

          { 

            text: "Take back what you said", 

            counterpoint: "Withdrawing a truthful report to protect yourself or your friendship doesn't undo what you know, it just ensures that the truth stays inside, attached to a lie you now have to maintain. If you lie, you are being dishonest and have betrayed yourself. The injustice you could have stopped remains and you end up betraying two things, your friend and yourself.", 

            consequence: { 

              title: "Double Compromise", 

              description: "You tell the administrator you think you misread the situation and are sorry for wasting their time. The investigation is dropped. Your friend wins the award and is relieved, though things between you are strange. You've told two lies now: once by saying nothing about the cheating, once by saying you were wrong to report it. The runner-up shakes the winner's hand at the ceremony. You watch and wonder at what point a person becomes someone they wouldn't recognise.", 

              choices: [] 

            } 

          } 

        ] 

      } 

    }, 

    { 

      text: "Do nothing (It's none of my business)", 

      counterpoint: "Choosing to do nothing is still a choice, one that actively benefits the person committing dishonesty and harms someone who earned their place fairly. Telling yourself it's none of your business can be a way of making peace with a decision that doesn't deserve peace. What would you want someone to do if the positions were reversed?", 

      consequence: { 

        title: "Deliberate Inaction", 

        description: "You decide it isn't your responsibility. Your friend wins the scholarship. Life moves on, at least on the surface. But you carry the knowledge the way you carry something heavy in a bag you never set down. The runner-up congratulates the winner warmly at the ceremony, unaware. That image stays with you longer than you expect.", 

        choices: [ 

          { 

            text: "Apologise to the runner-up without explaining why", 

            counterpoint: "An apology without truth gives you relief but offers the runner-up nothing real. They cannot appeal, cannot understand, and cannot make sense of your guilt. You are easing your own conscience at their expense, while the injustice remains completely intact beneath a surface of vague remorse.", 

            consequence: { 

              title: "Too Little, Too Late", 

              description: "Months later you find the runner-up and tell them you're sorry, but don't say for what. They're confused and a little moved, but have no idea what they're being apologised to for. They've already adjusted their plans. The scholarship is long gone. You've carried the full weight of the story alone, and lightened it only slightly, for yourself, not for them. The guilt doesn't leave the way you hoped it would.", 

              choices: [] 

            } 

          }, 

          { 

            text: "Tell the runner-up the full truth later", 

            counterpoint: "Coming forward after the ceremony means the scholarship may already be spent and any formal appeal could be far harder to pursue. Your honesty, though real, arrives too late to easily undo the harm. You may relieve your conscience while leaving the runner-up with the painful knowledge that nothing can now be changed.", 

            consequence: { 

              title: "The Truth Delivered Late", 

              description: "A month after the ceremony you sit down with the runner-up and tell them everything. They go quiet for a long time. They are grateful for the truth, but devastated by the timing. They pursue a formal complaint through the school, and while the investigation confirms what you said, the scholarship funds have already been disbursed and recovering them is uncertain. You did the honest thing, eventually. But honesty, you learn, has a window, and you let it close before you climbed through.", 

              choices: [] 

            } 

          } 

        ] 

      } 

    } 

  ] 

},

{
  dilemma_id: 3,
  title: "The Tomb of the Capulets",
  briefDescription: "You have heard that Juliet is dead. You ride back to Verona, grief-stricken, faced with the death of your beloved. What do you do?",
  description: "You have heard that Juliet is dead. You ride back to Verona, grief-stricken and desperate. The night is dark and the city sleeps. Everything you had left in the world is lying cold in a tomb. After a brutal battle with Paris, whom you have killed. You are left with a choice and the vial of poison you intended to use.",
  reflectiveQuestion1: "How would you feel if you were in Romeo's position, and how might that influence your decision-making in this dilemma?",
  reflectiveQuestion2: "How do we weigh the value of individual lives against the greater good in ethical decision-making?",
  reflectiveQuestion3: "In situations of moral dilemma, how do we navigate the tension between action and inaction, and what does that say about our values?",
  reflectiveQuestion4: "How does perspective influence our ethical judgments, and what can we learn from considering a dilemma from multiple viewpoints?",
      pastPostItNotes: [
    {
      question: "What does responsibility mean here?",
      answer: "I think responsibility means acting even if it feels wrong.",
      color: "#FFEAA7"
    },
    {
      question: "Would I pull the lever?",
      answer: "I wouldn't. I don't want to actively cause harm.",
      color: "#FAB1A0"
    },
        {
      question: "How would you feel about the consequences of your actions?",
      answer: "I wouldn't. I don't want to actively cause harm.",
      color: "#FAB1A0"
    },
        {
      question: "Would I pull the lever?",
      answer: "I wouldn't. I don't want to actively cause harm.",
      color: "#FAB1A0"
    }
  ],
  otherPerspective: {
    title: "The Tomb of the Capulets",
    perspective: "Friar Lawrence",
    dilemma: "You sent a letter to Romeo explaining that Juliet's death was a ruse, a sleeping draught, not real. The letter never arrived. You are running through the dark toward the tomb, knowing you are already too late, knowing this plan was yours. You hear a noise ahead. You are old and your legs are slow.",
    choices: [
      {
        text: "Run faster, shout out to stop him",
        counterpoint: "Shouting could wake the watch and bring guards to the tomb before you reach it. In trying to save Romeo you may condemn both of them to public arrest before Juliet even wakes."
      },
      {
        text: "Accept you cannot reach him in time",
        counterpoint: "Giving up absolves you of a second failure but guarantees the first one destroys two lives. You set this plan in motion. Is it enough to simply arrive after the damage is done?"
      },
      {
        text: "Go to Juliet's family instead and confess",
        counterpoint: "Confessing to the Capulets now, in the middle of the night, without knowing what Romeo has already done, may cause chaos before anyone can help. You are trading one desperate gamble for another."
      }
    ]
  },

    conclusions: [
    { title: "A Death Chosen", count: 0 },
    { title: "The Same Result", count: 0 },
    { title: "Condemned by Hesitation", count: 0 },
    { title: "Exile Over the Edge", count: 0 },
    { title: "Too Certain to Wait", count: 0 }
  ],

  choices: [
    {
      text: "Drink the poison",
      counterpoint: "You are acting on grief alone, in the dark, with no certainty of what is true. You love Juliet, your true love and wish to be with her. But the poison will kill you, and you will never be able to see your father and loved ones again.",
      consequence: {
        title: "A Death Chosen",
        description: "You push open the tomb and find her lying still, pale and cold to the touch. Every part of you is certain. You do not look for long. You take out the vial and speak to her one last time, telling her that you would rather follow her into death than live a single day in a world where she is not in it. You drink. You are gone by the time her eyes open. She wakes to the torch-light, confused, then quiet. She finds you beside her and understands everything in an instant and in her grief, dies with you. The Friar arrives seconds later, uselessly. The two families find them in the morning, together. The feud ends, but so did everything else. Verona mourns what it made inevitable.",
        choices: []
      }
    },
    {
      text: "Wait and look at her before deciding",
      counterpoint: "Every second you wait risks the watch arriving and finding you at the tomb of your enemy's daughter. You are already banished. And you have killed another man, the innocent Paris. Being found here means execution, not exile. Hesitation has its own cost, and you have already paid dearly for delays before.",
      consequence: {
        title: "A Moment's Pause",
        description: "Something holds you back, a stillness in the air, the way her face looks too peaceful rather than sunken. You have seen death. You are not sure this is it. The poison is in your hand but you have not moved it to your lips. The tomb is silent except for your own breathing. You wonder if living should be your punishment for your crimes. You consider waiting for the watch to come or drinking the vial and being with your beloved.",
        choices: [
          {
            text: "Drink the vial before the watch arrives",
            counterpoint: "Drinking the vial before the watch arrives means you are still choosing death, but now it seems you are only doing it to avoid the consequences of your actions.",
            consequence: {
              title: "The Same Result",
              description: "Her chest rises. You see it, faintly, then die. Realizing that she was alive, you feel a pang of regret, a pain worse than death. You kneel down and die, she opens her eyes and finds you there. Dead, the vial still in your hand. She understands what you did. She understands what was lost and in her grief, takes her own life, holding you in her arms.",
              choices: []
            }
          },
          {
            text: "The watch arrives before she wakes",
            counterpoint: "You can choose hesitation over action and it will still cost you everything, only differently. There is no version of being found at this tomb that ends without consequence for you. When the watch comes you either spend the rest of your life imprisoned as a murderer or executed in the end.",
            consequence: {
              title: "Condemned by Hesitation",
              description: "The guards find you at the entrance of the Capulet tomb, banished, armed, with a vial in your hand. They do not hear explanations. Juliet wakes alone to the sound of shouting and finds the tomb empty. The Friar tells her what happened. Romeo is taken before the Prince. The families converge. The truth comes out slowly, too slowly to undo the arrest. You survive, but everything else is tangled past recognition. Juliet pleads for your innocence but you are sentenced to life imprison. But the realization that she was alive fills your heart with joy.",
              choices: []
            }
          }
        ]
      }
    },
    {
      text: "Flee Verona entirely and grieve from afar",
      counterpoint: "Running means abandoning any chance of being with her, even in death. It also means carrying this loss alone, in exile, for the rest of your life, never being able to give her even that final act of love, however misguided. You will be branded a murderer and your honour forever tarnished, as a man on the run.",
      consequence: {
        title: "The Road Out of Verona",
        description: "You stand at the entrance of the tomb and cannot make yourself go back in. The grief is enormous but so is the fear. You are already dead in Verona's eyes. You turn and walk back into the dark. By morning you are past the city walls. You tell yourself it was the rational choice.",
        choices: [
          {
            text: "Send word back to the Friar from exile",
            counterpoint: "Sending word risks interception and gives you only the illusion of doing something. You left. No letter changes what that meant to the person who woke up in that tomb and found herself alone.",
            consequence: {
              title: "Exile Over the Edge",
              description: "Weeks later a message finds you. Juliet woke. She is alive. You are in Mantua. The distance between those two facts is the rest of your life. She is in a city you are forbidden to enter. You write letters that may or may not reach her. You wonder for years whether going back would have changed everything, and whether that wondering is a form of the cowardice you've been running from.",
              choices: []
            }
          },
          {
            text: "Go back to the tomb and drink the vial alone.",
            counterpoint: "Turning back now means you've wasted the time when leaving was safest, gained nothing, and arrived at exactly the same choice you started with, only now with less time before the watch comes.",
            consequence: {
              title: "Too Certain to Wait",
              description: "You turn around before you've gone a mile. You cannot do it. You go back. You enter the tomb. She is still lying still. This time you do not hesitate. You drink. She wakes three minutes later. Juliet in her grief kills herself, wishing to be with you. The Friar finds them both and has to decide, alone in that tomb, what to tell the world about what love costs when the city around it is built on hatred.",
              choices: []
            }
          }
        ]
      }
    }
  ]
},

{
  dilemma_id: 4,
  title: "Test",

  briefDescription:
    "Your group is presenting tomorrow. One member did nothing, but your whole group will receive the same grade. Do you expose them or protect the group’s harmony?",

  description:
    "Your final project presentation is tomorrow. It’s worth 40% of your grade. One member of your group barely contributed — they skipped meetings, ignored messages, and submitted nothing useful. The rest of you worked late nights to finish it. Your teacher grades the project collectively unless informed otherwise. You now have a choice.",
   reflectiveQuestion1: "What does it mean to be responsible for the consequences of your actions, even when those consequences are unintended?",
  reflectiveQuestion2: "How do we weigh the value of individual lives against the greater good in ethical decision-making?",
  reflectiveQuestion3: "In situations of moral dilemma, how do we navigate the tension between action and inaction, and what does that say about our values?",
  reflectiveQuestion4: "How does perspective influence our ethical judgments, and what can we learn from considering a dilemma from multiple viewpoints?",
      pastPostItNotes: [
    {
      question: "What does responsibility mean here?",
      answer: "I think responsibility means acting even if it feels wrong.",
      color: "#FFEAA7"
    },
    {
      question: "Would I pull the lever?",
      answer: "I wouldn't. I don't want to actively cause harm.",
      color: "#FAB1A0"
    },
        {
      question: "Test?",
      answer: "I wouldn't. I don't want to actively cause harm.",
      color: "#FAB1A0"
    },
        {
      question: "Would I pull the lever?",
      answer: "I wouldn't. I don't want to actively cause harm.",
      color: "#FAB1A0"
    }
  ],
  
  otherPerspective: {
    title: "The Group Project Dilemma",
    perspective: "The Underperforming Student",
    dilemma:
      "You’ve been overwhelmed at home. Financial stress, family issues, and exhaustion made it hard to focus. You didn’t tell your group because you were embarrassed. Now you sense they might report you. You know you didn’t contribute fairly — but failing this class could delay graduation.",
    choices: [
      {
        text: "Admit everything before they report you",
        counterpoint:
          "Confessing may cost you academically, but it restores honesty. Still, your group may resent that you waited until the last minute."
      },
      {
        text: "Say nothing and hope they stay silent",
        counterpoint:
          "Silence protects you short-term, but if they report you first, it may look worse and damage trust permanently."
      },
      {
        text: "Ask for another chance after presentation",
        counterpoint:
          "You are asking for fairness after benefiting from their effort. Is it fair to request compassion only when consequences arrive?"
      }
    ]
  },

  conclusions: [
    { title: "Honesty Before Harmony", count: 0 },
    { title: "Peace at a Price", count: 0 },
    { title: "Fairness Enforced", count: 0 },
    { title: "Reputation Damaged", count: 0 },
    { title: "Silent Resentment", count: 0 }
  ],

  choices: [
    {
      text: "Inform the teacher before the presentation",
      counterpoint:
        "Reporting ensures fairness, but it may fracture friendships and label you as someone who 'snitches.'",
      consequence: {
        title: "Formal Disclosure",
        description:
          "You email the teacher explaining the imbalance in contributions. The teacher thanks you and adjusts grading criteria. The underperforming student must complete an alternative assignment alone.",
        choices: [
          {
            text: "Explain your decision to the student calmly",
            counterpoint:
              "They may understand, or they may feel betrayed regardless of your reasoning.",
            consequence: {
              title: "Honesty Before Harmony",
              description:
                "The conversation is difficult but respectful. The student admits their struggles. The relationship is strained but grounded in truth. Your group feels grading was fair.",
              choices: []
            }
          },
          {
            text: "Avoid confrontation and let the teacher handle it",
            counterpoint:
              "Avoiding discussion protects you emotionally, but leaves unresolved tension.",
            consequence: {
              title: "Reputation Damaged",
              description:
                "The student learns you reported them indirectly. Rumors spread. Some classmates think you were justified. Others think you overreacted. Your grade is fair, but socially things shift.",
              choices: []
            }
          }
        ]
      }
    },
    {
      text: "Stay silent and accept the shared grade",
      counterpoint:
        "You preserve peace, but reward unfairness. The message sent may matter beyond this assignment.",
      consequence: {
        title: "Collective Grade",
        description:
          "The presentation goes well. Everyone receives a high mark. The teacher remains unaware of the imbalance.",
        choices: [
          {
            text: "Privately tell the student how it affected you",
            counterpoint:
              "Honesty without institutional consequences may restore trust — or create defensive hostility.",
            consequence: {
              title: "Silent Resentment",
              description:
                "You explain your frustration. The student apologizes sincerely. Whether they change long-term remains uncertain, but you feel lighter having spoken up.",
              choices: []
            }
          },
          {
            text: "Say nothing and move on",
            counterpoint:
              "Avoiding conflict feels easier now, but unspoken resentment can grow quietly.",
            consequence: {
              title: "Peace at a Price",
              description:
                "You maintain surface harmony, but inside you question whether fairness matters only when convenient. The imbalance lingers in memory longer than the grade does.",
              choices: []
            }
          }
        ]
      }
    }
  ]
}
]
