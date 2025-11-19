import React from "react";

interface ListProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  getKey?: (item: T, index: number) => string | number;
  emptyState?: React.ReactNode;
  className?: string;
}

export default function List<T>({
  items,
  renderItem,
  getKey,
  emptyState,
  className,
}: ListProps<T>) {
  if (items.length === 0 && emptyState) {
    return <>{emptyState}</>;
  }

  return (
    <div className={className}>
      {items.map((item, index) => {
        const key = getKey ? getKey(item, index) : index;
        return (
          <React.Fragment key={key}>{renderItem(item, index)}</React.Fragment>
        );
      })}
    </div>
  );
}
