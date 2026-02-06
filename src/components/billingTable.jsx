import { useState } from "react";
import { billingData } from "../constants/billingData";

const BillingRow = ({
    data,
    setData,
    level = 0
}) => {
    const [currentValue, setCurrentValue] = useState({
        id: "",
        index: null,
        value: ""
    })
    const [expanded, setExpanded] = useState({
        index: null,
        status: false
    });

    const isExpanded = (i) => expanded.status && expanded?.index === i;

    const handleAllocPercent = () => {
        if (!currentValue.value) return null;
        data?.forEach((ele) => {
            if (ele.id === currentValue.id) {
                let updatedData = [...data];
                updatedData[currentValue.index].value = data[currentValue.index].value + (Number(currentValue.value) / 100) * data[currentValue.index].value;
                updatedData[currentValue.index].variance = `${Number(currentValue.value)} %`
                setData(updatedData);
                setCurrentValue({
                    id: "",
                    index: null,
                    value: ""
                })
            }
        })
    }

    const handleAllocVal = () => {
        if (!currentValue.value) return null;
        data?.forEach((ele) => {
            if (ele.id === currentValue.id) {
                let updatedData = [...data];
                updatedData[currentValue.index].variance = ((Number(currentValue.value) - data[currentValue.index].value) / (Number(data[currentValue.index].value)) * 100).toFixed(2) + "%";
                updatedData[currentValue.index].value = currentValue.value;
                setData(updatedData);
                setCurrentValue({
                    id: "",
                    index: null,
                    value: ""
                })
            }
        })
    };


    return (
        <>
            {data?.map((item, i) => {
                let hasChildren = Array.isArray(item?.children) && item?.children?.length > 0;

                return (
                    <>
                        <tr
                            key={i}
                            style={{
                                translate: `${level * 10}px`
                            }}
                        >
                            <td className="border border-gray-300 p-2">{item.label}</td>
                            <td className="border border-gray-300 p-2">{item.value}</td>
                            <td className="border border-gray-300 p-2 ">
                                <input
                                    name="count"
                                    type="number"
                                    maxLength="100"
                                    placeholder="Enter value"
                                    onChange={(e) => {
                                        setCurrentValue({
                                            id: item.id,
                                            index: i,
                                            isChild: level > 0,
                                            value: e.target.value
                                        })
                                    }}
                                />
                            </td>
                            <td className="border border-gray-300 p-2">
                                <button className="p-2 rounded-md bg-blue-400" onClick={handleAllocPercent}>Allocate %</button>
                            </td>
                            <td className="border border-gray-300">
                                <button className="p-2 rounded-md bg-green-400" onClick={handleAllocVal}>Allocate Val</button>
                            </td>
                            <td className="border border-gray-300">{item.variance ?? "0 %"}</td>
                            {hasChildren && (
                                <td className="border border-gray-300">
                                    <button className="p-2 rounded-md bg-gray" onClick={() => setExpanded({
                                        index: i,
                                        status: expanded?.index === i ? !expanded.status : true
                                    })}>
                                        {isExpanded(i) ? "-" : "+"}
                                    </button>
                                </td>
                            )}
                        </tr>


                        {isExpanded(i) && (
                            <BillingRow data={data[expanded?.index]?.children} setData={setData} level={level + 1} />
                        )}
                    </>
                )
            })}
        </>
    )
}

const headers = ["Label", "Value", "Input", "Allocation %", "Allocation Val", "Variance %"]

const BillingTable = () => {

    const [initialBillingData, setInitialBillingData] = useState(billingData?.rows)

    return (
        <>
            <table className="table-auto">
                <thead>

                    <tr>
                        {headers.map((head) => (
                            <th className="w-1/6 border border-gray-300 p-2">{head}</th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    <BillingRow data={initialBillingData} setData={setInitialBillingData} />
                </tbody>
            </table >
        </>
    )
}

export default BillingTable;