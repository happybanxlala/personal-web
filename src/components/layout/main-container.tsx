export default function MainContainer({ children }: { children?: React.ReactNode }) {
    return (
        <div className="pt-[56px] mx-auto bg-white bg-opacity-70">
            {children}
        </div>
    );
};
