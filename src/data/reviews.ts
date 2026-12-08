export type GoogleReview = {
  id: string;
  name: string;
  year: number;
  text: string;
};

/** Verbatim Google reviews of Streitz Dental Arts. Typos are intentional. */
export const googleReviews = [
  {
    id: "donna-h",
    name: "Donna H",
    year: 2020,
    text: "Dr. Dan Jr. and all of his staff were simply “Amazing”!  I had two implants done.  Through the whole process Dr. Dan was very informative and truly concerned.  I received phone calls from him personally after procedures to check on me.  Highly recommend!!!",
  },
  {
    id: "maria-q",
    name: "Maria Q",
    year: 2021,
    text: "At Streitz Dental Arts I had a very pleasant experience. The staff were very capable in their duties and very friendly. When I first got there I could not smile. Dr. Dan Jr. was very knowledgeble and kind, he took time explaining each treatment options in detail, so I could choose the one I would be more pleased with. He was so concerned about my oral health, that he came back from a vacation earlier just to get the job done. I am very happy with the end result, and being able to smile freely again, is priceless.",
  },
  {
    id: "danielle-b",
    name: "Danielle B",
    year: 2017,
    text: "I haven't gone to a dentist in several years. I had a bad experience as a teenager at the dentist and I've been terrified of them ever since. Dr. Dan Jr. was nice and fast. He explained my xrays to me, explained exactly what he was doing, and didn't rush me into making a big monetary decision with my dental health. He gave me his professional opinion and was polite and understanding. I will definitely be doing my follow-up appointments!",
  },
  {
    id: "leanne-p",
    name: "Leanne P",
    year: 2018,
    text: "Dr. Dan Jr started helping my mom this past year with her many dental issues. Dr. Dan Jr and his staff are always very friendly, kind, patient and helpful -- concerned about relieving pain or discomfort, flexible with scheduling, realistic about outcomes. They do not push/suggest expensive procedures unless that is the only option (eg. dentures). I highly recommend them!",
  },
  {
    id: "katie-s",
    name: "Katie S",
    year: 2016,
    text: "I came to Streitz Dental after having problems at a previous dental office. Streitz Dental was able to schedule an emergency session and Dr. Dan Jr. identified and corrected the issue immediately. Since that time Dr. Dan Jr. has continued to go above and beyond. He and his staff are friendly, accommodating and most importantly, competent. 10/10",
  },
  {
    id: "jason-v",
    name: "Jason V",
    year: 2016,
    text: "Streitz Dental Arts exemplifies the professional dental experience. Their dentists, hygienists, and receptionists are always very friendly and make you feel welcome when you visit their office. Dr. Dan Jr. once kept the office open late to perform an emergency root canal, demonstrating their dedication to their patients well-being. Streitz Dental Arts provides a personal and enjoyable dental experience. I recommend them without hesitation.",
  },
  {
    id: "ray-f",
    name: "Ray F",
    year: 2018,
    text: "Dr. Dan Jr. was excellent! Patient, professional and thoughtful. He took time to explain what he was doing and why. It was my first time at Streitz Dental Arts and I intend staying with them. Very nice staff. I highly recommend them.",
  },
  {
    id: "laurie-s",
    name: "Laurie S",
    year: 2017,
    text: "I have been to numerous dentist over the last few years and everyone of them wanted to pull all my teeth n leave me with dentures at 40 years old.  I had 11 teeth pulled about 2 years ago and having a horrible experience with the bottom.  I Google Streitz dental and made an appt to see doctor Dan junior.  Together we formed a plan on how to save my remaining teeth.  I now can see a light at the end of the tunnel,  that I will be able to smile with complete confidence and soon to be able to bite into food instead of cutting it up like a child.  Its going to be a long process but I have complete faith in Streitz Dental Arts. They are the must amazing dental facility I have ever come across.  I would recommend them to anyone.",
  },
  {
    id: "anthony-v",
    name: "Anthony V",
    year: 2016,
    text: "I’ve been a patient of Dr. Dan, Jr. for 3 years and have consistently received a professional experience by him and his entire team. The staff is always friendly and genuinely cares about their patients. For this reason (among many others), I make the one hour drive versus going to a dentist closer to where I live.",
  },
  {
    id: "bill-m",
    name: "Bill M",
    year: 2017,
    text: "Dr. Dan Jr. and Maddie have hit it out of the park again!  Three fillings, no significant discomfort.  That's saying a lot for a guy who spent over 30 years significantly uncomfortable with dentists!  Now the rest of my family is signed up to get great service and care at Streitz Dental Arts!  Yours should too!",
  },
] as const satisfies readonly GoogleReview[];

const byId = new Map<string, GoogleReview>(
  googleReviews.map((review) => [review.id, review]),
);

function pick(ids: readonly string[]) {
  return ids.map((id) => {
    const review = byId.get(id);
    if (!review) throw new Error(`Missing review ${id}`);
    return review;
  });
}

/** Strongest six for the home page, in the order they were supplied. */
export const homeReviews = pick([
  "donna-h",
  "maria-q",
  "danielle-b",
  "leanne-p",
  "katie-s",
  "jason-v",
]);

/** Implant page: Donna, Maria, and Laurie first, then three more. */
export const implantReviews = pick([
  "donna-h",
  "maria-q",
  "laurie-s",
  "danielle-b",
  "leanne-p",
  "jason-v",
]);

export const treatmentPlanReviews = pick([
  "danielle-b",
  "leanne-p",
  "ray-f",
  "katie-s",
  "maria-q",
  "laurie-s",
]);

export const googleReviewsUrl =
  "https://www.google.com/maps/place/?q=place_id:ChIJDcO62gxhDogRMwBlJLKszro";

export const reviewCaption =
  "Google reviews of Streitz Dental Arts, Joliet, IL, from Dr. Streitz's clinical practice.";
