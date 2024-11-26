export default function MainContainer({ children }: { children?: React.ReactNode }) {
    return (
        <div className="mx-auto bg-white">
            {children}
        </div>
    );
};
