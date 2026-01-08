import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

interface TestItem {
  name: string;
  reference: string;
  unit: string;
  significance: string;
}

interface TestPanelProps {
  title: string;
  description: string;
  tests: TestItem[];
  clinicalUse: string[];
}

const TestPanel = ({ title, description, tests, clinicalUse }: TestPanelProps) => {
  return (
    <Card className="shadow-card overflow-hidden">
      <CardHeader className="bg-muted/50 border-b">
        <CardTitle className="text-xl font-serif">{title}</CardTitle>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/30">
              <tr>
                <th className="text-left px-4 py-3 text-sm font-semibold text-foreground">Test</th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-foreground">Reference Range</th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-foreground hidden md:table-cell">Clinical Significance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {tests.map((test, index) => (
                <tr key={index} className="hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-3">
                    <span className="font-medium text-foreground">{test.name}</span>
                  </td>
                  <td className="px-4 py-3">
                    <code className="text-sm bg-muted px-2 py-1 rounded text-foreground">
                      {test.reference} {test.unit}
                    </code>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground hidden md:table-cell">
                    {test.significance}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t bg-muted/20">
          <p className="text-sm font-medium text-foreground mb-2">Clinical Applications:</p>
          <div className="flex flex-wrap gap-2">
            {clinicalUse.map((use, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {use}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TestPanel;
