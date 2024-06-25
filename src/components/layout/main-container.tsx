export default function MainContainer({ children }: { children?: React.ReactNode }) {
    return (
        // <div className="bg-gradient-to-b from-white from-5% via-yellow-200 via-30% to-emerald-100 to-90% bg-opacity-50">
            // <div className="md:block md:container mx-auto bg-black bg-opacity-70">
            <>
            {children}
            </>    
            // </div>
        // </div>
    );
};
