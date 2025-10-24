import React from 'react'

const MapArray = () => {

    //map() 함수
    // - 배열 내 있는 요소(데이터)를 순차적으로 접근한 후, 새로운 배열을 생성하는 함수

    const numbers = [1,2,3,4,5];

    const products = [
        {id:1, proName: "아이폰17pro", price:1500000, manu:"Apple"},
        {id:2, proName: "아이폰16pro", price:1300000, manu:"Apple"},
        {id:3, proName: "아이폰15pro", price:1100000, manu:"Apple"},
    ];

    let result = products.map((item, index) => {
        return (
            <div key={index}>
                <p>{item.id}</p>
                <p>{item.proName}</p>
                <p>{item.price}</p>
                <p>{item.manu}</p>
            </div>
        );
    });

  return (
    <div>
        <h1>map()함수 실습</h1>

        {result}

        <div>
            {/* 화면에 배열데이터를 렌더링하는 방법*/}
            {numbers.map((item, index) => (
                <p key={index}>{item} | {index}</p>

            ))}
        </div>
    
    <hr></hr>
    <div>
        {/* return문 바깥쪽에서 반복할 때 활용 */}
            {numbers.map((item, index) => {
               return <p key={index}>{item} | {index}</p>

})}
        </div>
    </div>
  )
}

export default MapArray