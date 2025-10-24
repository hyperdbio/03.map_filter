import React from 'react'

const FilterArray = () => {

    const products = [
        {id:1, proName: "아이폰17pro", price:1500000, manu:"Apple"},
        {id:2, proName: "아이폰16pro", price:1300000, manu:"Apple"},
        {id:3, proName: "아이폰15pro", price:1100000, manu:"Apple"},
        {id:4, proName: "갤럭시s25", price:1200000, manu:"삼성"},
        {id:5, proName: "갤럭시 폴드7", price:1600000, manu:"삼성"},
    ];

    //filter함수
    // - 배열 내 요소 중에서 특정 조건에 해당하는 요소만 반환하여 새로운 배열로 생성하는 함수
    // 반환하여 새로운 배열로 생성하는 함수
    // - 새로운 배열을 화면에 렌더링할 때 map()를 활용
    let result = products.filter((item)=> item.manu === "삼성");

    console.log(result);

    const handleClick = () => {
        let result = products.filter((item)=> item.manu === "Apple");

        console.log(result);
    }

  return (
    <div>
        <h1>filter함수 실습</h1>

        {result.map((item, index)=> (
            <div key={item.id}>
                <p>{item.proName} | {item.price} | {item.manu}</p>
            </div>
        
        ))}

        <button onClick={handleClick}>Apple 상품만 보기</button>
        
    </div>
  )
}


export default FilterArray