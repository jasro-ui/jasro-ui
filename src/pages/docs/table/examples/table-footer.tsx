import { Table } from "@jasro/table.tsx";

export default function TableFooter() {
  return (
    <Table className="max-w-sm">
      <caption>Prices include VAT.</caption>
      <tbody>
        <tr>
          <td>Team plan</td>
          <td className="text-right tabular-nums">$24</td>
        </tr>
        <tr>
          <td>Extra space</td>
          <td className="text-right tabular-nums">$6</td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <td>Total</td>
          <td className="text-right tabular-nums">$30</td>
        </tr>
      </tfoot>
    </Table>
  );
}
