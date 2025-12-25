export default function Card(props) {
    // flow the data into question component
    const qData = props.qList
    const questionList = qData.map(
        (item, index) => <div key={index} className={`py-8 ${index !== qData.length-1 ? 'border-b-2 border-bg' : ''}
                                flex flex-col gap-8`}>
            <div className="flex justify-between items-center gap-4">
                <h2>{item.question}</h2>
                <button className="w-[25px] min-w-[25px] cursor-pointer" onClick={() => props.handleClick(index)} >
                    <img src={item.show ? '/images/icon-minus.svg' : '/images/icon-plus.svg'} alt={item.show ? 'a minus pattern button that is able to hide the answer' : 'a plus pattern button that is able to showcase the hidden answer'} />
                </button>
            </div>
        {/* hidden answers */}
            {item.show && 
                <p>{item.answer}</p>
            }
        </div>
    )

   return (
    <section>
        {/* background image */}
        <picture className="absolute top-0 left-0 h-1/3 w-full -z-10">
            <source media='(min-width: 640px)' srcSet="/images/background-pattern-desktop.svg"/>
            <img src="/images/background-pattern-mobile.svg" alt="messy lines on a dark purple background" className="object-cover w-full"/>
        </picture>
        {/* main content */}
        <div className="bg-white container-pro rounded-xl py-6">
            <div className="flex gap-8 items-center">
                <picture>
                    <img src="/images/icon-star.svg" alt="A purple star logo" />
                </picture>
                <h1>FAQs</h1>
            </div>
            <article>
                {questionList}
            </article>
        </div>
    </section>
   )
}