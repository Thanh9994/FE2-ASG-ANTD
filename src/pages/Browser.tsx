

const Browser = () => {
  return (
    <div>
        <section className="w-full flex justify-center py-10">
            <div className="max-w-7xl w-full bg-[#F0F0F0] rounded-3xl shadow-lg p-14">
            
            {/* Title */}
            <h2 className="text-5xl font-extrabold text-center mb-18 mt-4 tracking-wide">
            BROWSE BY DRESS STYLE
            </h2>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 my-8">

            {/* Casual */}
            <div className="relative rounded-2xl overflow-hidden bg-gray-100 h-64">
                <img
                src="/images/Casual.png"
                className="absolute inset-0 w-full h-full object-fill"
                alt="Casual"
                />
                <span className="absolute top-6 left-8 text-4xl font-semibold text-black">
                Casual
                </span>
            </div>

            {/* Formal */}
            <div className="relative rounded-2xl overflow-hidden bg-gray-100 h-64">
                <img
                src="/images/Formal.png"
                className="absolute inset-0 w-full h-full object-fill"
                alt="Formal"
                />
                <span className="absolute top-6 left-8 text-4xl font-semibold text-black">
                Formal
                </span>
            </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-8 my-8">
            {/* Party */}
            <div className="relative rounded-2xl overflow-hidden bg-gray-100 h-64">
                <img
                src="/images/party.png"
                className="absolute inset-0 w-full h-full object-fill"
                alt="Party"
                />
                <span className="absolute top-6 left-8 text-4xl font-semibold text-black">
                Party
                </span>
            </div>

            {/* Gym */}
            <div className="relative rounded-2xl overflow-hidden bg-gray-100 h-64">
                <img
                src="/images/Gymm.png"
                className="absolute inset-0 w-full h-full object-fill"
                alt="Gym"
                />
                <span className="absolute top-6 left-8 text-4xl font-semibold text-black">
                Gym
                </span>
            </div>

            </div>
        </div>
        </section>

    </div>
  )
}

export default Browser
