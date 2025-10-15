import React, { useState,useEffect} from 'react'

const Hook = () => {
    const[emp,setEmp]=useState([{"eid":2576,"ename":"Gangu","esal":1000},
    {"eid":2576,"ename":"Gangu","esal":1000},
    {"eid":2576,"ename":"Gangu","esal":1000},
    {"eid":2576,"ename":"Gangu","esal":1000},
    {"eid":2576,"ename":"Gangu","esal":1000}]);

  return (
    <div>
    <table border={1} cellPadding={10} cellSpacing={10}>
      <thead>
        <tr>
          <th>eid</th>
          <th>ename</th>
          <th>esal</th>
        </tr>
      </thead>
      <tbody>
        {
        emp.map((element,index)=>{
            return(
              <tr>
                <td>{element.eid} </td>
                 <td>{element.ename} </td>
                  <td>{element.esal} </td>
              </tr>
            )
          })
      }
      </tbody>
    </table>
    </div>

  )
}

export default Hook;