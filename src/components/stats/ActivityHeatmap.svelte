<script lang="ts">
  let { dailyActivity }: { dailyActivity?: Record<string, number> } = $props();

  const getJakartaDateString = (date = new Date()) =>
    date.toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });

  const colors = [
    "bg-accent dark:bg-accent/40 border-transparent",
    "bg-primary/20 dark:bg-primary/10 border-primary/20",
    "bg-primary/40 dark:bg-primary/30 border-primary/30",
    "bg-primary/70 dark:bg-primary/60 border-primary/50",
    "bg-primary dark:bg-primary border-primary shadow-[0_0_10px_rgba(var(--primary),0.3)]",
  ];

  const getLevel = (v: number) => {
    if (v === 0) return 0;
    if (v < 100) return 1;
    if (v < 1000) return 2;
    if (v < 5000) return 3;
    return 4;
  };

  type Day = { date: string; value: number; dayOfWeek: number } | null;

  const weeks = $derived.by((): Day[][] => {
    if (!dailyActivity) return [];

    const todayJakartaStr = getJakartaDateString();
    const currentYear = parseInt(todayJakartaStr.substring(0, 4));
    const startDateStr = `${currentYear}-01-01`;

    const daysMap = new Map<string, number>();
    const startDate = new Date(`${startDateStr}T00:00:00+07:00`);
    const d = new Date(startDate);

    while (getJakartaDateString(d) <= todayJakartaStr) {
      const dateStr = getJakartaDateString(d);
      daysMap.set(dateStr, 0);
      d.setDate(d.getDate() + 1);
    }

    Object.entries(dailyActivity).forEach(([date, value]) => {
      if (daysMap.has(date)) daysMap.set(date, value);
    });

    const allDays: Day[] = Array.from(daysMap.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, value]) => ({
        date,
        value,
        dayOfWeek: new Date(date + "T12:00:00+07:00").getDay(),
      }));

    const result: Day[][] = [];
    let currentWeek: Day[] = [];

    if (allDays.length > 0) {
      const firstDayOfWeek = allDays[0]!.dayOfWeek;
      for (let i = 0; i < firstDayOfWeek; i++) currentWeek.push(null);
    }

    allDays.forEach((day) => {
      currentWeek.push(day);
      if (currentWeek.length === 7) {
        result.push(currentWeek);
        currentWeek = [];
      }
    });

    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) currentWeek.push(null);
      result.push(currentWeek);
    }

    return result;
  });
</script>

{#if dailyActivity}
  <div class="custom-scrollbar overflow-x-auto pb-4">
    <div class="flex min-w-max gap-2">
      {#each weeks as week, weekIndex (weekIndex)}
        <div class="flex flex-col gap-2">
          {#each week as day, dayIndex (dayIndex)}
            <div
              title={day ? `${day.date}: ${day.value} chars` : ""}
              class="h-4 w-4 rounded-[4px] border transition-all duration-300 {day
                ? `${colors[getLevel(day.value)]} cursor-pointer hover:scale-125 hover:rotate-3`
                : 'border-transparent bg-transparent'}"
            ></div>
          {/each}
        </div>
      {/each}
    </div>
  </div>
{/if}
