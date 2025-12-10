const Stats = () => {
  return (
    <div className="container mx-auto px-5 mt-20">
      <h2 className="text-3xl text-center font-semibold mb-8">Our Impact</h2>
      <div className="bg-accent py-20 rounded-xl text-center">
        <div className="grid md:grid-cols-4 gap-8">
          {[
            { num: "150+", label: "Verified Guides" },
            { num: "12,000+", label: "Tours Completed" },
            { num: "4.8★", label: "Average Rating" },
            { num: "30+", label: "Cities Covered" },
          ].map((stat, i) => (
            <div key={i}>
              <h3 className="text-3xl font-bold">{stat.num}</h3>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Stats;
