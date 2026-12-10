const stacks = [
  "next.js",
  "typescript",
  "go",
  "node.js",
  "postgresql",
  "mysql",
  "rabbitmq",
  "m-pesa daraja",
  "docker",
  "react native",
  "redis",
  "linux vps",
];

export default function CustomMarquee() {
  return (
    <div className="relative w-full overflow-hidden bg-paper py-8">
      <div className="relative left-[-2%] w-[104%] -rotate-1 border-y-[3px] border-ink bg-yellow py-3">
        <div className="overflow-hidden">
          <div className="marquee-track items-center">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1}
                className="flex shrink-0 items-center gap-8 pr-8"
              >
                {stacks.map((name) => (
                  <span
                    key={name}
                    className="flex items-center gap-8 whitespace-nowrap text-[30px] font-extrabold lowercase leading-none text-on-accent"
                  >
                    {name}
                    <span aria-hidden className="text-xl text-on-accent/60">
                      ◆
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
