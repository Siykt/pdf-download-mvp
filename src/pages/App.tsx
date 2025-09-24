import ViteIcon from '@/assets/SVG/vite.svg';
import { generatePdf } from '@/lib/pdf';
import { useEffect, useState } from 'react';
import Mock from 'mockjs';
import Button from '@/components/Button';

const App = () => {
  const [data, setData] = useState([
    {
      name: Mock.mock('@cname'),
      age: 30,
      desc: Mock.mock('@cparagraph'),
    },
    {
      name: Mock.mock('@cname'),
      age: 25,
      desc: Mock.mock('@cparagraph'),
    },
  ]);

  const gen = async () => {
    generatePdf(
      {
        defaultStyle: {
          font: 'NotoSansTC',
        },
        content: [
          {
            table: {
              headerRows: 1,
              widths: ['*', '*', '*'],
              body: [['名称', '年龄', '描述'], ...data.map((item) => [item.name, item.age, item.desc])],
            },
          },
        ],
      },
      'document.pdf'
    );
  };
  return (
    <div className="flex max-w-lg mx-auto flex-col items-center justify-center h-screen gap-4 of-hidden">
      <div v-if="result.description" className="space-y-1">
        <p className="text-sm font-medium text-gray-600 dark:text-neutral-300">数据</p>
        <pre className="max-h-[50vh] overflow-auto whitespace-pre-wrap break-words rounded-md bg-gray-50 p-3 text-sm text-gray-800 dark:bg-neutral-800 dark:text-neutral-200">
          <code>{JSON.stringify(data, null, 2)}</code>
        </pre>
      </div>
      <Button className="inline-flex items-center justify-center h-12 rounded-xl btn-primary" onClick={gen}>
        <div className="h-8 flex items-center justify-center">生成 PDF</div>
      </Button>
    </div>
  );
};

export default App;
