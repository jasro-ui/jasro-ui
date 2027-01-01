import { buttonClass } from "../../button";
import { Empty } from "../../empty";

export interface OrderDoneProps {
  number: string;
  email?: string;
  shopHref: string;
}

export function OrderDone({ number, email, shopHref }: OrderDoneProps) {
  return (
    <Empty
      role="status"
      level={2}
      icon={
        <svg viewBox="0 0 16 16" fill="none">
          <path
            d="m3 8.5 3.5 3.5L13 4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      }
      title={`Order ${number} is placed`}
      text={email && `We have sent the details to ${email}.`}
      className="py-16"
    >
      <a href={shopHref} className={buttonClass({ variant: "outline" })}>
        Back to the shop
      </a>
    </Empty>
  );
}
