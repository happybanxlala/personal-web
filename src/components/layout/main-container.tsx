export default function MainContainer({ children }: { children?: React.ReactNode }) {
    return (
        <div className="bg-gradient-to-b from-white from-5% via-yellow-200 via-30% to-emerald-100 to-90% bg-opacity-50">
            <div className="hidden 2xl:block 2xl:container mx-auto px-5 py-5 bg-white bg-opacity-90">
                {children}
            </div>
        </div>
    );
};
