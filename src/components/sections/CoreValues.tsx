import { teacher } from "@/data/teacher";
import { Icon } from "@/components/ui/Icon";

/** Dải giá trị cốt lõi */
export function CoreValues() {
  return (
    <section aria-label="Giá trị cốt lõi" className="border-y border-beige-dark/60 bg-beige">
      <div className="no-scrollbar container-x flex gap-3 overflow-x-auto py-5 lg:justify-between">
        {teacher.coreValues.map((v) => (
          <span key={v} className="flex shrink-0 items-center gap-2 text-sm font-medium whitespace-nowrap">
            <Icon name="check" className="h-4 w-4 text-rose" />
            {v}
          </span>
        ))}
      </div>
    </section>
  );
}
