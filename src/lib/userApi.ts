import { User } from "@/Types/user";
import jsonUsers from "./users.json";
import { ASSETS_USER_ICON_DEFAULT, ASSETS_USER_ICON_PRELOC } from "./constants";

export const getUser = (username?: string | null) => {
    let user: User = {
        name: username ?? "Visitor",
        iconImg: ASSETS_USER_ICON_PRELOC + ASSETS_USER_ICON_DEFAULT,
    };

    if (!username)
        return user;

    const Users = jsonUsers as unknown as User[];
    let res = Users.find((user) => user.name === username);
    if (res)
        user.iconImg = ASSETS_USER_ICON_PRELOC + res.iconImg;

    return user;
}
