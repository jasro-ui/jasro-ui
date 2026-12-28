import { Badge } from "@jasro/badge.tsx";
import { Table } from "@jasro/table.tsx";

const orders = [
  { id: 1024, name: "Aziza Karimova", status: "Paid", total: "$48.00" },
  { id: 1023, name: "Timur Aliev", status: "Waiting", total: "$120.50" },
  { id: 1022, name: "Malika Yusupova", status: "Paid", total: "$16.90" },
];

export default function TableDemo() {
  return (
    <Table>
      <thead>
        <tr>
          <th>Order</th>
          <th>Customer</th>
          <th>Status</th>
          <th className="text-right">Total</th>
        </tr>
      </thead>
      <tbody>
        {orders.map(({ id, name, status, total }) => (
          <tr key={id}>
            <td className="tabular-nums">{id}</td>
            <td>{name}</td>
            <td>
              <Badge variant={status === "Paid" ? "soft" : "outline"}>{status}</Badge>
            </td>
            <td className="text-right tabular-nums">{total}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
