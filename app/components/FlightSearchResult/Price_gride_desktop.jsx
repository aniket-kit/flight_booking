import React from 'react'

const prices = [
  ['837', '592', '592', '1308', '837'],
  ['837', '592', '592', '837', '1308'],
  ['624', '592', '837', '592', '592'],
  ['1308', '624', '624', '837', '624'],
  ['592', '624', '1308', '837', '624'],
];
const headers = ['2/12', '2/13', '2/14', '2/15', '2/16'];
const rows = ['3/7', '3/8', '3/9', '3/10', '3/11'];


const Price_gride_desktop = () => {
  return (
 <div className="bg-white rounded-xl border p-4 shadow-sm text-sm">
      <h3 className="font-medium text-gray-700 mb-2">Price grid <span className="text-gray-400">(flexible dates)</span></h3>
      <table className="w-[40%] table-fixed border-collapse">
        <thead>
          <tr>
            <th className="w-12"></th>
            {headers.map((h, i) => (
              <th key={i} className="text-gray-400 font-normal">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {prices.map((row, i) => (
            <tr key={i}>
              <td className="text-gray-400">{rows[i]}</td>
              {row.map((cell, j) => (
                <td key={j} className="text-center py-1">{`$${cell}`}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Price_gride_desktop
