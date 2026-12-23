export default function ValuesPage() {
  const values = [
    { title: "Real Ingredients", body: "Fresh veggies, exotic fruits, paneer, nuts, and whole grains—no artificial colours or shortcuts." },
    { title: "Food With Integrity", body: "Ozone-washed produce, transparent weighing at the counter, and strict cold-chain hygiene." },
    { title: "Locally Sourced", body: "Daily procurement from local farms to cut food miles and support regional agriculture." },
    { title: "Eco Responsibility", body: "Compostable takeaway bowls, reusable glass juice bottles, and minimal single-use plastics." },
  ];
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-extrabold text-[#1f5c34] mb-10">Our Values</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {values.map((v) => (
          <div key={v.title} className="bg-white p-8 rounded-2xl border border-stone-200">
            <h2 className="text-xl font-bold text-[#1f5c34]">{v.title}</h2>
            <p className="text-stone-600 mt-2">{v.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
