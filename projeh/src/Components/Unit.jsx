import React from 'react'

export default function Unit({ units }) {

    const items = units?.map((e, index) =>
        <div key={index} className={`one-third ${units.length - 1 === index && 'no-border'}`}>
            <div className={`stat`}>{e.state}</div>
            <div className={`stat-value`}>{e.value}</div>
        </div>)
    return (
        <>
            {items}
        </>
    )
}
