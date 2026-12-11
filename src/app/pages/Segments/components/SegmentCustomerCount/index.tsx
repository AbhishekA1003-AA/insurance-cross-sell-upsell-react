
import "./segment.customer.count.css";

interface Props {
    count: number;
    label?: string;
}

export default function SegmentCustomerCount({
    count,
    label = "Customers in segment",
}: Props) {
    return (
        <div className="segment-customer-count">
            <span>{label}</span>
            <strong>{count.toLocaleString("en-IN")}</strong>
        </div>
    );
}
