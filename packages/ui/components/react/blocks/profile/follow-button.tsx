"use client";

import { useState } from "react";
import { Button, type ButtonProps } from "../../button";

export interface FollowButtonProps extends Omit<ButtonProps, "children" | "onClick" | "variant"> {
  defaultFollowing?: boolean;
  onFollow?: (following: boolean) => void;
}

export function FollowButton({ defaultFollowing = false, onFollow, ...props }: FollowButtonProps) {
  const [following, setFollowing] = useState(defaultFollowing);

  return (
    <Button
      variant={following ? "soft" : "primary"}
      aria-pressed={following}
      onClick={() => {
        setFollowing(!following);
        onFollow?.(!following);
      }}
      {...props}
    >
      {following ? "Following" : "Follow"}
    </Button>
  );
}
